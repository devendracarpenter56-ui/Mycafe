import React,{useState} from 'react';
import './Login.css';
import cafeBackground from './assets/Cafeimg/cafeBackground.jpg';






function Login() {

  const [formData, setFormData] = useState({
    username: '',
   
    password: ''
  });

  const handleChange = (e) => {
    setFormData({ 
      ...formData, 
      [e.target.name]: e.target.value 
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault(); 
    console.log('Form Data:', formData);
       localStorage.setItem('LoginData', JSON.stringify(formData));
    // toast.success('Form submitted successfully!');
    
    
    setFormData({
      username: '',
     
      password: ''
    });
  };
  // const handleSubmit = (e) => {
    
  //   toast.success('Form submitted!');
   
  // };

  return (
 <div className="signup">
  
    <div className="box">
      <h1> Login </h1>
      <img src={cafeBackground} alt="cafeimg" className='background-img' />
      <form onSubmit={handleSubmit} >
        <input type="text" name='username'   placeholder="Username" value={formData.username}
            onChange={handleChange}required />
         
        <input type="password" name='password'  placeholder="Password" value={formData.password}
            onChange={handleChange}required />
            <button type="submit">Login</button><hr /><br />
        <button type="submit">Sign Up</button>
      </form>
    </div>
  </div>
  );
}

export default Login;