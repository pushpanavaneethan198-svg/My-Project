const users=[
    {id:1,name:"js",email:"admin@gmail.com"},
    {id:2,name:"node",email:"user@gmail.com"}
]



// GET /api/users
export const getUser=(req,res)=>{
    return res.status(200).json(users)
}

// GET /api/users/:id

export const getUserById=(req,res)=>{
    const user=users.find((u)=>u.id===parseInt(req.params.id));

    debugger;
    if(!user) return res.status(404).json({message:"User not found"})
    
    res.status(200).json(user)
}

// POST /api/users


export const createUser=(req,res)=>{
    const {name,email}=req.body;

    if(!name||!email) return res.status(400).json({message:"Name and Email Required"})
    
    const newUser={id:users.length+1,name,email}

    users.push(newUser)
    res.status(201).json(newUser)
}