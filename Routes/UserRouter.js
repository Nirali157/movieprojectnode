const express = require("express")
const { Register, Delete, Getall, Update } = require("../Controller/UserController")

const U_router = express.Router()

U_router.post("/register", Register)
U_router.delete("/:id", Delete)
U_router.get("/all", Getall)
U_router.patch("/update/:id", Update)


module.exports = U_router