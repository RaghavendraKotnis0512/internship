import express from "express";
import members from "../../Members.js";
import { v4 as uuidv4 } from "uuid";
const router = express.Router();

router.get('/:id', (req, res) => {
  const found = members.some(member => member.id === parseInt(req.params.id));
  if (found) {
    res.json(members.filter(member => member.id === parseInt(req.params.id)));
  } else {
    res.status(400).json({ msg: 'No member found' });
  }
});

router.get('/', (req, res) => {
  res.json(members);
});

//create
router.post('/',(req,res)=>{
    
    const newMember={
        id:uuidv4(),
        name:req.body.name
    }

    if(!newMember){
       return res.status(400);
    }
    members.push(newMember);
    res.json(newMember);
});

router.put('/:id', (req, res) => {
    const found = members.some(member => member.id === parseInt(req.params.id));
    if (found) {
      const updMember=req.body;
      members.forEach(member=>{
        if(member.id===parseInt(req.params.id)){
            member.name=updMember.name?updMember.name:member.name;
            res.json({msg:'member updated'});
        }
      })
    } else {
      res.status(400).json({ msg: 'No member found' });
    }
  });

  router.delete('/:id', (req, res) => {
    const found = members.some(member => member.id === parseInt(req.params.id));
    if (found) {
      res.json({msg:'Deletd',
        members:members.filter(member => member.id !== parseInt(req.params.id))});
    } else {
      res.status(400).json({ msg: 'No member found' });
    }
  });

export default router;
