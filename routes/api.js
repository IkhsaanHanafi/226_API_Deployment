const express = require("express");
const router = express.Router();

const komikController = require("../controllers/komikController");
const userController = require("../controllers/userController");
const authModule = require("../middleware/authMiddleware");

// ambil fungsi pake nama yang mungkin dipake di controller lu
const pick = (obj, names, label) => {
  for (const n of names) {
    if (typeof obj[n] === "function") return obj[n];
  }
  throw new Error(
    `Fungsi ${label} gak ketemu. Export yang ada: ${Object.keys(obj).join(", ")}`
  );
};

const auth =
  typeof authModule === "function"
    ? authModule
    : pick(authModule, ["verifyToken", "authMiddleware", "authenticate", "auth", "protect"], "auth middleware");

// ===== AUTH =====
router.post("/register", pick(userController, ["register", "registerUser", "createUser"], "register"));
router.post("/login", pick(userController, ["login", "loginUser"], "login"));

// ===== KOMIK =====
router.get("/komik", pick(komikController, ["getAllKomik", "getKomik", "getAll", "getKomiks", "index"], "get all komik"));
router.get("/komik/:id", pick(komikController, ["getKomikById", "getKomikByID", "getById", "show"], "get komik by id"));
router.post("/komik", auth, pick(komikController, ["createKomik", "addKomik", "create", "store"], "create komik"));
router.put("/komik/:id", auth, pick(komikController, ["updateKomik", "editKomik", "update"], "update komik"));
router.delete("/komik/:id", auth, pick(komikController, ["deleteKomik", "removeKomik", "delete", "destroy"], "delete komik"));

module.exports = router;