const router = require("express").Router();
const controller = require("../controllers/staff.controller");
const auth = require("../middlewares/auth.middleware");
const permit = require("../middlewares/permission.middleware");

router.post("/", auth(), permit("staff.create"), controller.createStaff);
router.get("/", auth(), permit("staff.view"), controller.listStaff);
router.put("/:id", auth(), permit("staff.update"), controller.updateStaff);
router.patch(
  "/:id/status",
  auth(),
  permit("staff.status"),
  controller.toggleStaffStatus
);
router.delete("/:id", auth(), permit("staff.delete"), controller.deleteStaff);
router.get("/:id", auth(), permit("staff.view"), controller.getStaffById);

module.exports = router;
