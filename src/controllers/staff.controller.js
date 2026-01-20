const bcrypt = require("bcrypt");
const { Op } = require("sequelize");
const {
  sequelize,
  User,
  Staff,
  StaffAddress,
  StaffEducation,
  StaffDesignationSalary,
  Role,
  Department,
  Designation,
  Shift,
  EmploymentStatus,
} = require("../../models");
const { response } = require("express");

exports.createStaff = async (req, res) => {
  const transaction = await sequelize.transaction();

  try {
    const {
      user,
      staff,
      address,
      educations = [],
      designation_salary,
    } = req.body;

    if (!user || !staff) {
      return res.status(400).json({
        isSuccess: false,
        responseCode: 400,
        message: "User and Staff data required",
      });
    }

    if (
      !user.name ||
      !user.email ||
      !user.mobile ||
      !user.password ||
      !user.role_id
    ) {
      return res.status(400).json({
        isSuccess: false,
        responseCode: 400,
        message: "User fields missing",
      });
    }

    const role = await Role.findByPk(user.role_id);
    if (!role) {
      return res.status(400).json({
        isSuccess: false,
        responseCode: 400,
        message: "Invalid role_id",
      });
    }

    if (
      !staff.employee_code ||
      !staff.joining_date ||
      !staff.department_id ||
      !staff.designation_id ||
      !staff.shift_id ||
      !staff.employment_status_id
    ) {
      return res.status(400).json({
        isSuccess: false,
        responseCode: 400,
        message: "Staff mandatory fields missing",
      });
    }

    if (user.password.length < 6) {
      return res.status(400).json({
        isSuccess: false,
        responseCode: 400,
        message: "Password min 6 chars",
      });
    }

    const existingUser = await User.findOne({
      where: { [Op.or]: [{ email: user.email }, { mobile: user.mobile }] },
    });
    if (existingUser) {
      return res.status(409).json({
        isSuccess: false,
        responseCode: 409,
        message: "Email or mobile already exists",
      });
    }

    const existingStaff = await Staff.findOne({
      where: { employee_code: staff.employee_code },
    });
    if (existingStaff) {
      return res.status(409).json({
        isSuccess: false,
        responseCode: 409,
        message: "Employee code already exists",
      });
    }

    if (!(await Department.findByPk(staff.department_id)))
      throw new Error("Invalid department");
    if (!(await Designation.findByPk(staff.designation_id)))
      throw new Error("Invalid designation");
    if (!(await Shift.findByPk(staff.shift_id)))
      throw new Error("Invalid shift");
    if (!(await EmploymentStatus.findByPk(staff.employment_status_id)))
      throw new Error("Invalid employment status");

    const hashedPassword = await bcrypt.hash(user.password, 10);
    const createdUser = await User.create(
      {
        name: user.name,
        email: user.email,
        mobile: user.mobile,
        password: hashedPassword,
        role_id: user.role_id,
      },
      { transaction }
    );

    const createdStaff = await Staff.create(
      {
        user_id: createdUser.id,
        employee_code: staff.employee_code,
        joining_date: staff.joining_date,
        blood_group: staff.blood_group,
        department_id: staff.department_id,
        designation_id: staff.designation_id,
        shift_id: staff.shift_id,
        employment_status_id: staff.employment_status_id,
      },
      { transaction }
    );

    if (address) {
      await StaffAddress.create(
        { staff_id: createdStaff.id, ...address },
        { transaction }
      );
    }

    for (const edu of educations) {
      if (!edu.degree || !edu.institution) {
        throw new Error("Education degree and institution required");
      }
      await StaffEducation.create(
        { staff_id: createdStaff.id, ...edu },
        { transaction }
      );
    }

    if (designation_salary) {
      await StaffDesignationSalary.create(
        { staff_id: createdStaff.id, ...designation_salary },
        { transaction }
      );
    }

    await transaction.commit();

    return res.status(201).json({
      isSuccess: true,
      responseCode: 201,
      message: "Staff created successfully",
      staff_id: createdStaff.id,
    });
  } catch (error) {
    await transaction.rollback();
    console.error(error);
    return res
      .status(500)
      .json({ isSuccess: false, responseCode: 500, message: error.message });
  }
};

exports.listStaff = async (req, res) => {
  try {
    const staff = await Staff.findAll({
      where: { is_active: true },
      include: [
        { model: User, as: "user", attributes: { exclude: ["password"] } },
        { model: StaffAddress, as: "address" },
        { model: StaffEducation, as: "educations" },
        { model: StaffDesignationSalary, as: "designation_salaries" },
      ],
      order: [["created_at", "DESC"]],
    });

    res.status(200).json({
      isSuccess: true,
      message: "Staff retrieved successfully",
      responseCode: 200,
      data: staff,
    });
  } catch (err) {
    res
      .status(500)
      .json({ isSuccess: false, responseCode: 500, message: "Server error" });
  }
};

exports.updateStaff = async (req, res) => {
  const transaction = await sequelize.transaction();

  try {
    const staffId = req.params.id;
    const { user, staff, address, educations } = req.body;

    const staffRecord = await Staff.findByPk(staffId);
    if (!staffRecord) {
      return res.status(404).json({
        isSuccess: false,
        responseCode: 404,
        message: "Staff not found",
      });
    }

    if (user) {
      if (user.email || user.mobile) {
        const duplicateUser = await User.findOne({
          where: {
            [Op.or]: [
              user.email ? { email: user.email } : null,
              user.mobile ? { mobile: user.mobile } : null,
            ].filter(Boolean),
            id: { [Op.ne]: staffRecord.user_id },
          },
        });

        if (duplicateUser) {
          return res.status(409).json({
            isSuccess: false,
            responseCode: 409,
            message: "Email or mobile already exists",
          });
        }
      }

      const userUpdateData = {
        name: user.name,
        email: user.email,
        mobile: user.mobile,
      };

      await User.update(userUpdateData, {
        where: { id: staffRecord.user_id },
        transaction,
      });
    }

    if (staff) {
      const staffUpdateData = {
        blood_group: staff.blood_group,
        department_id: staff.department_id,
        designation_id: staff.designation_id,
        shift_id: staff.shift_id,
        employment_status_id: staff.employment_status_id,
      };

      await staffRecord.update(staffUpdateData, { transaction });
    }

    if (address) {
      const existingAddress = await StaffAddress.findOne({
        where: { staff_id: staffId },
      });

      if (existingAddress) {
        await existingAddress.update(address, { transaction });
      } else {
        await StaffAddress.create(
          { staff_id: staffId, ...address },
          { transaction }
        );
      }
    }
    if (Array.isArray(educations)) {
      await StaffEducation.destroy({
        where: { staff_id: staffId },
        transaction,
      });

      for (const edu of educations) {
        if (!edu.degree || !edu.institution) {
          throw new Error("Education degree and institution required");
        }

        await StaffEducation.create(
          { staff_id: staffId, ...edu },
          { transaction }
        );
      }
    }

    await transaction.commit();

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: "Staff updated successfully",
    });
  } catch (err) {
    await transaction.rollback();
    console.error("Update staff error:", err);

    res.status(500).json({
      isSuccess: false,
      responseCode: 500,
      message: err.message,
    });
  }
};

exports.deleteStaff = async (req, res) => {
  const transaction = await sequelize.transaction();

  try {
    const staffId = req.params.id;

    const staff = await Staff.findByPk(staffId);
    if (!staff) {
      return res.status(404).json({
        isSuccess: false,
        responseCode: 404,
        message: "Staff not found",
      });
    }

    await staff.update(
      {
        is_active: false,
      },
      { transaction }
    );

    await User.update(
      {
        is_active: false,
        is_delete: true,
      },
      { where: { id: staff.user_id }, transaction }
    );

    await transaction.commit();

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: "Staff deleted successfully",
    });
  } catch (err) {
    await transaction.rollback();
    res.status(500).json({
      isSuccess: false,
      responseCode: 500,
      message: "Server error",
    });
  }
};

exports.toggleStaffStatus = async (req, res) => {
  const transaction = await sequelize.transaction();

  try {
    const staffId = req.params.id;
    const { is_active } = req.body;

    if (typeof is_active !== "boolean") {
      return res.status(400).json({
        isSuccess: false,
        responseCode: 400,
        message: "is_active must be true or false",
      });
    }

    const staff = await Staff.findByPk(staffId);
    if (!staff) {
      return res.status(404).json({
        isSuccess: false,
        responseCode: 404,
        message: "Staff not found",
      });
    }

    await staff.update({ is_active }, { transaction });
    await User.update(
      { is_active },
      { where: { id: staff.user_id }, transaction }
    );

    await transaction.commit();

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: `Staff ${is_active ? "activated" : "deactivated"} successfully`,
    });
  } catch (err) {
    await transaction.rollback();
    res.status(500).json({
      isSuccess: false,
      responseCode: 500,
      message: "Server error",
    });
  }
};

exports.getStaffById = async (req, res) => {
  try {
    const staffId = req.params.id;

    const staff = await Staff.findOne({
      where: {
        id: staffId,
        is_active: true,
      },
      include: [
        {
          model: User,
          as: "user",
          attributes: { exclude: ["password"] },
          include: [
            {
              model: Role,
              as: "role",
              attributes: ["id", "name"],
            },
          ],
        },
        {
          model: Department,
          as: "department",
          attributes: ["id", "name"],
        },
        {
          model: Designation,
          as: "designation",
          attributes: ["id", "name"],
        },
        {
          model: Shift,
          as: "shift",
          attributes: ["id", "name"],
        },
        {
          model: EmploymentStatus,
          as: "employment_status",
          attributes: ["id", "name"],
        },
        {
          model: StaffAddress,
          as: "address",
        },
        {
          model: StaffEducation,
          as: "educations",
        },
        {
          model: StaffDesignationSalary,
          as: "designation_salaries",
        },
      ],
    });

    if (!staff) {
      return res.status(404).json({
        isSuccess: false,
        responseCode: 404,
        message: "Staff not found",
      });
    }

    return res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: "Staff retrieved successfully",
      data: staff,
    });
  } catch (err) {
    console.error("Get staff by id error:", err);
    return res.status(500).json({
      isSuccess: false,
      responseCode: 500,
      message: "Server error",
    });
  }
};
