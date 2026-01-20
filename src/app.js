const express = require('express');
const cors = require("cors"); 
const connectDB = require('./config/database');
const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/user.routes');
const moduleRoutes = require('./routes/module.routes');
const permissionRoutes = require('./routes/permission.routes');
const rolePermissionRoutes = require('./routes/rolePermission.routes');
const roleRoutes = require('./routes/role.routes');
const leadStatusRoutes = require('./routes/leadStatus.routes');
const leadSourceRoutes = require('./routes/leadSource.routes');
const priorityRoutes = require('./routes/priority.routes');
const leadRoutes = require('./routes/lead.routes');
const departmentRoutes = require('./routes/department.routes');
const designationRoutes = require('./routes/designation.routes');
const shiftRoutes = require('./routes/shift.routes');
const employmentStatusRoutes = require('./routes/employmentStatus.routes');
const staffRoutes = require('./routes/staff.routes');
const contactSourceRoutes = require('./routes/contactSource.routes');
const contactStageRoutes = require('./routes/contactStage.routes');
const companyTypeRoutes = require('./routes/companyType.routes');
const industryRoutes = require('./routes/industry.routes');
const companyRoutes = require('./routes/company.routes');
const contactRoutes = require('./routes/contact.routes');
const taskStatusRoutes = require('./routes/taskStatus.routes');
const taskTypeRoutes = require('./routes/taskType.routes');
const app = express();

app.use(
  cors({
    origin: function (origin, callback) {
      callback(null, true);
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());

// connect database
connectDB();

// routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/modules', moduleRoutes);
app.use('/api/permissions', permissionRoutes);
app.use('/api/role-permissions', rolePermissionRoutes);
app.use('/api/roles', roleRoutes);
app.use('/api/lead-statuses', leadStatusRoutes);
app.use('/api/lead-sources', leadSourceRoutes);
app.use('/api/priorities', priorityRoutes);
app.use('/api/leads', leadRoutes);
app.use('/api/departments', departmentRoutes);
app.use('/api/designations', designationRoutes);
app.use('/api/shifts', shiftRoutes);
app.use('/api/employment-statuses', employmentStatusRoutes);
app.use('/api/staff', staffRoutes);
app.use('/api/contact-sources', contactSourceRoutes);
app.use('/api/contact-stages', contactStageRoutes);
app.use('/api/company-types', companyTypeRoutes);
app.use('/api/industries', industryRoutes);
app.use('/api/companies', companyRoutes);
app.use('/api/contacts', contactRoutes);
app.use('/api/task-statuses', taskStatusRoutes);
app.use('/api/task-types', taskTypeRoutes);

app.get('/', (req, res) => {
  res.send('API running with DB');
});

module.exports = app;
