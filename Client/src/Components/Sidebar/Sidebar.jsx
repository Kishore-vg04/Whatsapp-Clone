import React, { useEffect,useState } from 'react';
import './Sidebar.css';
import axios from 'axios';
import { Avatar, IconButton } from '@mui/material';
import { useStateValue } from '../ContextApi/StateProvider';
import DonutLargeIcon from '@mui/icons-material/DonutLarge';
import ChatIcon from '@mui/icons-material/Chat';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import SidebarChat from '../SidebarChat/SidebarChat';

const Sidebar = () => {
  const [{ user }] = useStateValue();

  const [rooms,setRooms] = useState([]);
  useEffect(()=>{
    axios.get("http://localhost:5000/all/rooms")
    .then((response)=>{setRooms(response.data)});
  },[]);
  

  return (
    <div className='sidebar'>
      <div className='sidebar-header'>
        <Avatar src={user?.photoURL} />
        <div className='sidebar-headerright'>
          <IconButton>
            <DonutLargeIcon />
          </IconButton>
          <IconButton>
            <ChatIcon />
          </IconButton>
          <IconButton>
            <MoreVertIcon />
          </IconButton>
        </div>
      </div>
      <div className='sidebar-search'>
        <div className='sidebar-searchcontainer'>
          <SearchOutlinedIcon />
            <input placeholder='Search or start new chat' type='text' />
        </div>
      </div>
      <div className='sidebar-chats'>
        <SidebarChat addnewChat/>
        {
          rooms.map((room)=>(
            <SidebarChat key={room._id} id={room._id} name={room.name}/>
          ))
        }
      </div>
    </div>
  );
};

export default Sidebar;