const express = require("express");
const { v4: uuidv4 } = require("uuid");
const Pass = require("../models/Pass");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/create", auth, async(req, res) => {

    try {

        const { passType, route, price, validTill } = req.body;

        const passExists = await Pass.findOne({
            userId: req.user.id,
            route
        });

        if(passExists) {
            return res.status(400).json({
                msg: "Duplicate pass not allowed"
            });
        }

        const pass = new Pass({
            userId: req.user.id,
            passType,
            route,
            price,
            validTill,
            passId: uuidv4()
        });

        await pass.save();

        res.json(pass);

    } catch(err) {
        res.status(500).send("Server Error");
    }
});

module.exports = router;