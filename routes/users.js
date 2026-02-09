const express = require('express');
const users = require('../data/users');
const router = express.Router();

const checkAuth = (req, res, next) => {
    const password = req.headers['password']; // ከ Postman Header የሚመጣ

    if (password === '12345') {
        console.log("ጥበቃው አልፏል!");
        next(); // ወደ ቀጣዩ ስራ (Delete) እንዲያልፍ ይፈቅዳል
    } else {
        res.status(401).json({ success: false, message: "የተሳሳተ የይለፍ ቃል!" });
    }
};
// (using Get)/api/users   to get all users
router.get("/", (req, res) => {
    //console.log("Get all users");
    //console.log(users);
    res.json({
        success:true,
        data: users
    })
})
 // (using Get) /api/users/by id (1፣2፣3)
router.get("/:id", (req, res) => {
         const userId = req.params.id;
         const user= users.find(u=> u.id === parseInt(userId));
         if(!user){
            return res.status(404).json({
                success: false,
                Message: "User not found"
            })
         }
        res.json({
                success:true,
                data: user
    })
        
})

//(post)/api/users  //አዲስ user add or create ለማድረግ
router.post("/", (req,res)=>{
    const newId =users.length +1;
    console.log(req.body);
    const {name,email, role} = req.body;
    const newUser= {
        id: newId,
        name,
        email,
        role
    }
    users.push(newUser);
    res.status(201).json({
        success:true,
        data: newUser
    })
})

router.put("/:id", (req,res)=>{
    const userId = req.params.id;
    const user = users.find(u => u.id === parseInt(userId));
    if (!user) {
        return res.status(404).json({
            success:false,
            massage: "User not found"
        })
    }
    const {name, email, role} = req.body;
    user.name = name || user.name;
    user.email =email || user.email;
    user.role = role || user.role;

    res.json({
        success:true,
        data:user

    })
})

router.delete("/:id", checkAuth, (req, res) => {
    const userId = req.params.id;
    const userIndex = users.findIndex(u => u.id === parseInt(userId));

    if (userIndex === -1) {
        return res.status(404).json({ 
            success: false, 
            message: "ሊጠፋ የፈለገው ሰው አልተገኘም!" 
        })
    }
    // ተጠቃሚውን ከ Array ውስጥ ማውጣት (splice)
    users.splice(userIndex, 1);

    res.json({
        success: true,
        message: `ID ${userId} የሆነው ተጠቃሚ ጠፍቷል!`,
        data: users
    })
})

module.exports = router;
