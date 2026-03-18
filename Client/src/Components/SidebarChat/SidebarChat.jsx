import React, { useState, useEffect } from 'react'
import './SidebarChat.css'
import { Avatar } from '@mui/material'
import axios from 'axios';
import { Link } from "react-router-dom";

const SidebarChat = ({addnewChat,name,id}) => {
    const [seed,setSeed] = useState('');
    useEffect(()=>{
        setSeed(Math.floor(Math.random() * 5000));
    },[]);

    const createChat = async()=>{
      const roomName = prompt("Please eneter name for room");
      if(roomName){
        try{
          await axios.post("http://localhost:5000/group/create",{
            groupName:roomName
          })
        }catch(err){
          console.log(err);
        }
      }
    }
  return !addnewChat ? (
    <Link to={`/rooms/${id}`}>
      <div className='sidebarChat'>
          <Avatar src={`https://api.dicebear.com/9.x/human/${seed}.svg`}/>
          <div className='sidebarChat-info'>
              <h2>{name}</h2>
          </div>
      </div>
    </Link>
  ) : (
    <div className='sidebarChat' onClick={createChat}>
        <h2>Add new Chat</h2>
    </div>
  )
}

export default SidebarChat