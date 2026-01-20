const {
  Contact,
  ContactAddress,
  User,
  Company,
  Department,
  Industry
} = require('../../models');
const { Op } = require('sequelize');

exports.createContact = async (req, res) => {
  const transaction = await Contact.sequelize.transaction();

  try {
    const { contact, address } = req.body;

    if (!contact) {
      return res.status(400).json({ isSuccess: false, responseCode: 400, message: 'Contact data is required' });
    }

    if (!contact.first_name || !contact.email) {
      return res.status(400).json({
        isSuccess: false,
        responseCode: 400,
        message: 'First name and email are required'
      });
    }

    const emailExists = await Contact.findOne({
      where: { email: contact.email }
    });

    if (emailExists) {
      return res.status(409).json({
        isSuccess: false,
        responseCode: 409,
        message: 'Email already exists'
      });
    }

    const createdContact = await Contact.create(contact, { transaction });

    if (address) {
      await ContactAddress.create(
        {
          contact_id: createdContact.id,
          ...address
        },
        { transaction }
      );
    }

    await transaction.commit();

    res.status(201).json({
      isSuccess: true,
      responseCode: 201,
      message: 'Contact created successfully',
      contact_id: createdContact.id
    });

  } catch (error) {
    await transaction.rollback();
    console.error('Create contact error:', error);

    res.status(500).json({
      isSuccess: false,
      responseCode: 500,
      message: 'Server error'
    });
  }
};

exports.listContacts = async (req, res) => {
  try {
    let { page = 1, limit = 10 } = req.query;
    page = parseInt(page);
    limit = parseInt(limit);

    const offset = (page - 1) * limit;

    const { rows, count } = await Contact.findAndCountAll({
      where: { is_delete: false },
      include: [
        { model: ContactAddress, as: 'address' },
        { model: User, as: 'owner', attributes: ['id', 'name'] },
        { model: Company, as: 'company', attributes: ['id', 'name'] },
        { model: Department, as: 'department', attributes: ['id', 'name'] },
        { model: Industry, as: 'industry', attributes: ['id', 'name'] }
      ],
      order: [['created_at', 'DESC']],
      limit,
      offset
    });

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: 'Contacts retrieved successfully',
      total: count,
      page,
      limit,
      AllContacts: rows
    });

  } catch (error) {
    console.error('List contact error:', error);
    res.status(500).json({
      isSuccess: false,
      responseCode: 500,
      message: 'Server error'
    });
  }
};

exports.listActiveContacts = async (req, res) => {
  try {
    const contacts = await Contact.findAll({
      where: {
        is_delete: false,
        is_active: true
      },
      attributes: [
        'id',
        'first_name',
        'last_name'
      ],
      order: [['id', 'DESC']]
    });

    const formatted = contacts.map(c => ({
      id: c.id,
      name: `${c.first_name} ${c.last_name || ''}`.trim()
    }));

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: 'Active contacts fetched successfully',
      data: formatted
    });

  } catch (error) {
    console.error('Active contacts dropdown error:', error);
    res.status(500).json({
      isSuccess: false,
      responseCode: 500,
      message: 'Server error'
    });
  }
};

exports.getContactById = async (req, res) => {
  try {
    const contact = await Contact.findOne({
      where: {
        id: req.params.id,
        is_delete: false
      },
      include: [
        { model: ContactAddress, as: 'address' },
        { model: User, as: 'owner', attributes: ['id', 'name'] },
        { model: Company, as: 'company', attributes: ['id', 'name'] },
        { model: Department, as: 'department', attributes: ['id', 'name'] },
        { model: Industry, as: 'industry', attributes: ['id', 'name'] }
      ]
    });

    if (!contact) {
      return res.status(404).json({
        isSuccess: false,
        responseCode: 404,
        message: 'Contact not found'
      });
    }

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: 'Contact retrieved successfully',
      Contacts: contact
    });

  } catch (error) {
    console.error('Get contact error:', error);
    res.status(500).json({
      isSuccess: false,
      responseCode: 500,
      message: 'Server error'
    });
  }
};

exports.updateContact = async (req, res) => {
  const transaction = await Contact.sequelize.transaction();

  try {
    const contactId = req.params.id;
    const { contact, address } = req.body;

    if (!contact && !address) {
      return res.status(400).json({
        isSuccess: false,
        responseCode: 400,
        message: 'Nothing to update'
      });
    }

    const contactRecord = await Contact.findByPk(contactId);
    if (!contactRecord) {
      return res.status(404).json({
        isSuccess: false,
        responseCode: 404,
        message: 'Contact not found'
      });
    }

    if (contact?.email) {
      const exists = await Contact.findOne({
        where: {
          email: contact.email,
          id: { [Op.ne]: contactId }
        }
      });

      if (exists) {
        return res.status(409).json({
          isSuccess: false,
          responseCode: 409,
          message: 'Email already exists'
        });
      }
    }

    if (contact) {
      await contactRecord.update(contact, { transaction });
    }

    if (address) {
      const addressRecord = await ContactAddress.findOne({
        where: { contact_id: contactId }
      });

      if (addressRecord) {
        await addressRecord.update(address, { transaction });
      } else {
        await ContactAddress.create(
          { contact_id: contactId, ...address },
          { transaction }
        );
      }
    }

    await transaction.commit();

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: 'Contact updated successfully'
    });

  } catch (error) {
    await transaction.rollback();
    console.error('Update contact error:', error);

    res.status(500).json({
      isSuccess: false,
      responseCode: 500,
      message: 'Server error'
    });
  }
};

exports.toggleContactStatus = async (req, res) => {
  try {
    const contact = await Contact.findByPk(req.params.id);
    if (!contact) {
      return res.status(404).json({
        isSuccess: false,
        responseCode: 404,
        message: 'Contact not found'
      });
    }

    contact.is_active = !contact.is_active;
    await contact.save();

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: `Contact ${contact.is_active ? 'activated' : 'deactivated'} successfully`
    });

  } catch (error) {
    res.status(500).json({
      isSuccess: false,
      responseCode: 500,
      message: 'Server error'
    });
  }
};

exports.deleteContact = async (req, res) => {
  try {
    const contact = await Contact.findByPk(req.params.id);
    if (!contact) {
      return res.status(404).json({
        isSuccess: false,
        responseCode: 404,
        message: 'Contact not found'
      });
    }

    contact.is_delete = true;
    contact.is_active = false;
    await contact.save();

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: 'Contact deleted successfully'
    });

  } catch (error) {
    res.status(500).json({
      isSuccess: false,
      responseCode: 500,
      message: 'Server error'
    });
  }
};