import { Router } from "express";
import adminController from "../controllers/admin.controller.js";

const router = Router();


export default router
    .post('/',adminController.createAdmin)
    .post('/signin', adminController.signIn)
    .get('/',adminController.getAll)
    .get('/:id',adminController.getById)
    .patch('/:id',adminController.update)
    .delete('/',adminController.delete)


/////constructorga har bir funksiyani qayta chaqirib registratsiya qilish 

// import { Router } from "express";
// import adminController from "../controllers/admin.controller.js";

// const router = Router();

// router.post("/", adminController.create.bind(adminController));
// router.get("/", adminController.getAll.bind(adminController));
// router.get("/:id", adminController.getById.bind(adminController));
// router.put("/:id", adminController.update.bind(adminController));
// router.delete("/:id", adminController.delete.bind(adminController));

// export default router;