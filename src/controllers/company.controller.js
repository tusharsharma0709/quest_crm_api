const {
  sequelize,
  Company,
  CompanyAddress,
  Industry,
  CompanyType,
  User
} = require('../../models');

exports.createCompany = async (req, res) => {
  const transaction = await sequelize.transaction();

  try {
    const { company, address } = req.body;

    // 🔹 Simple validation
    if (!company || !company.name || company.name.trim() === '') {
      await transaction.rollback();
      return res.status(400).json({
        isSuccess: false,
        responseCode: 400,
        message: 'Company name is required'
      });
    }

    const createdCompany = await Company.create(
      {
        name: company.name,
        owner_id: company.owner_id || null,
        industry_id: company.industry_id || null,
        company_type_id: company.company_type_id || null,
        company_size: company.company_size || null,
        annual_revenue: company.annual_revenue || null,
        phone: company.phone || null,
        email: company.email || null,
        website: company.website || null,
        linkedin: company.linkedin || null,
        twitter: company.twitter || null,
        instagram: company.instagram || null,
        facebook: company.facebook || null
      },
      { transaction }
    );

    if (address) {
      await CompanyAddress.create(
        {
          company_id: createdCompany.id,
          ...address
        },
        { transaction }
      );
    }

    await transaction.commit();

    res.status(201).json({
      isSuccess: true,
      responseCode: 201,
      message: 'Company created successfully',
      company_id: createdCompany.id
    });

  } catch (err) {
    await transaction.rollback();
    console.error(err);
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.listCompanies = async (req, res) => {
  try {
    const page = parseInt(req.query.page || 1);
    const limit = parseInt(req.query.limit || 10);
    const offset = (page - 1) * limit;

    const companies = await Company.findAll({
      where: {
        is_delete: false
      },
      include: [
        { model: Industry, as: 'industry' },
        { model: CompanyType, as: 'company_type' },
        { model: User, as: 'owner', attributes: ['id', 'name'] },
        { model: CompanyAddress, as: 'address', required: false }
      ],
      order: [['id', 'DESC']],
      limit,
      offset
    });

    res.status(200).json({
      isSuccess: true,
      page,
      limit,
      count: companies.length,
      data: companies,
      message: 'Companies retrieved successfully'
    });

  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.getCompanyById = async (req, res) => {
  try {
    const company = await Company.findOne({
      where: {
        id: req.params.id,
        is_delete: false
      },
      include: [
        { model: Industry, as: 'industry' },
        { model: CompanyType, as: 'company_type' },
        { model: User, as: 'owner', attributes: ['id', 'name'] },
        { model: CompanyAddress, as: 'address', required: false }
      ]
    });

    if (!company) {
      return res.status(404).json({
        isSuccess: false,
        message: 'Company not found',
        responseCode: 404
      });
    }

    res.status(200).json({ isSuccess: true, responseCode: 200, message: 'Company retrieved successfully',data: company });

  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.updateCompany = async (req, res) => {
  const { company, address } = req.body;

  if ((!company || Object.keys(company).length === 0) && !address) {
    return res.status(400).json({
      isSuccess: false,
      responseCode: 400,
      message: 'Nothing to update'
    });
  }

  const transaction = await sequelize.transaction();

  try {
    const companyRecord = await Company.findByPk(req.params.id);

    if (!companyRecord || companyRecord.is_delete) {
      await transaction.rollback();
      return res.status(404).json({
        isSuccess: false,
        responseCode: 404,
        message: 'Company not found'
      });
    }

    if (company) {
      await companyRecord.update(company, { transaction });
    }

    if (address) {
      const existingAddress = await CompanyAddress.findOne({
        where: { company_id: companyRecord.id }
      });

      if (existingAddress) {
        await existingAddress.update(address, { transaction });
      } else {
        await CompanyAddress.create(
          { company_id: companyRecord.id, ...address },
          { transaction }
        );
      }
    }

    await transaction.commit();
    res.status(200).json({ isSuccess: true, responseCode: 200, message: 'Company updated successfully' });

  } catch (err) {
    await transaction.rollback();
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.toggleCompanyStatus = async (req, res) => {
  const { is_active } = req.body;

  if (typeof is_active !== 'boolean') {
    return res.status(400).json({
      isSuccess: false,
      responseCode: 400,
      message: 'is_active is required'
    });
  }

  try {
    const company = await Company.findByPk(req.params.id);

    if (!company || company.is_delete) {
      return res.status(404).json({
        isSuccess: false,
        responseCode: 404,
        message: 'Company not found'
      });
    }

    company.is_active = is_active;
    await company.save();

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: `Company ${is_active ? 'activated' : 'deactivated'} successfully`
    });

  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.deleteCompany = async (req, res) => {
  try {
    const company = await Company.findByPk(req.params.id);

    if (!company || company.is_delete) {
      return res.status(404).json({
        isSuccess: false,
        responseCode: 404,
        message: 'Company not found'
      });
    }

    company.is_delete = true;
    company.is_active = false;
    await company.save();

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: 'Company deleted successfully'
    });

  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.listActiveCompanies = async (req, res) => {
  try {
    const companies = await Company.findAll({
      where: {
        is_delete: false,
        is_active: true
      },
      attributes: ['id', 'name'],
      order: [['id', 'DESC']]
    });

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: 'Active companies fetched successfully',
      data: companies
    });

  } catch (err) {
    console.error('Dropdown company error:', err);
    res.status(500).json({
      isSuccess: false,
      responseCode: 500,
      message: 'Server error'
    });
  }
};
