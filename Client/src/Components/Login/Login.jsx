import { Button } from "@mui/material";
import {auth,provider} from '../../Firebase';
import {signInWithPopup} from "firebase/auth";
import './Login.css';
import { useStateValue } from "../ContextApi/StateProvider";
import { actionTypes } from "../ContextApi/Reducer";

const Login = () => {
    const [state,dispatch] = useStateValue();
    console.log(state);
    const signin = ()=>{
        signInWithPopup(auth,provider).then((result)=>{
            dispatch({
                type: actionTypes.SET_USER,
                user: result.user
            });
        })
        .catch((error)=>{
            console.log(error);
        });
    };

  return (
    <div className='login'>
        <div className='login-container'>
            <img src='https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/WhatsApp.svg/3840px-WhatsApp.svg.png' alt='WhatsApp Logo'/>
            <div className='Login-text'>
                <h2>Sign in to WhatsApp</h2>
            </div>
            <Button onClick={signin}>Sign in with Google</Button>
        </div>
    </div>
  )
}

export default Login