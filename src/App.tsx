import "./App.css"
import { useState } from "react"


const rePractical = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;


function App() {
  const validate = (email: string) => rePractical.test(email);
  const handleSubmit = (e: React.FormEvent<HTMLElement>) => {
    e.preventDefault()
    console.log(userInfo)

    setUserInfo({
    name: "",
    lastName: "",
    email: "",
    password: ""
    })

    if(userInfo.name === "") {
  setErrors({
    ...errors, name: "First Name cannot be empty" //მიუბრუნდი ერრორებს
  })

  return;
}

    if(userInfo.lastName === "") {
      setErrors({
    ...errors, lastName: "Last Name cannot be empty"
  }) 
     
    }

     if (!validate(userInfo.email)) {
    setErrors(prev => ({ ...prev, email: "Invalid email address" }));
   
  }

  if(userInfo.password === "") {
    setErrors({
      ...errors, password: "Password cannot be empty"
    })
  }


  }
const [userInfo, setUserInfo] = useState({
  name: "",
  lastName: "",
  email: "",
  password: ""

})

const [errors, setErrors] = useState ({
  name: "",
  lastName: "",
  email: "",
  password: ""
})

const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
  setUserInfo({...userInfo, 
    [event.target.name]: 
    event.target.value
  })



  
}


  return (
    <>
      <form 
      style={{display: "flex", flexDirection: "column"}}
      onSubmit={handleSubmit}
      >
        <label htmlFor="name">
          Name: 
        </label>
        <input 
        type="text"
        id= "name"
        name="name"
        value={userInfo.name}
        onChange={handleChange}
        />
        {errors.name ? <p style={{color: "red"}}>{errors.name}</p> : null}
        <label htmlFor="lastName">
          Last Name: 
        </label>
        <input 
        type="text"
        id= "lastName"
        name="lastName"
        value={userInfo.lastName}
        onChange={handleChange}
        />
        {errors.lastName ? <p style={{color: "red"}}>{errors.lastName}</p> : null}
        <label htmlFor="eMail">
          E-mail: 
        </label>
        <input 
        type="text"
        id= "eMail"
        name="email"
        value={userInfo.email}
        onChange={handleChange}
        />
        {errors.email ? <p style={{color: "red"}}>{errors.email}</p> : null}
        <label htmlFor="password">
          Password: 
        </label>
        <input 
        type="password"
        id= "password"
        name="password"
        value={userInfo.password}
        onChange={handleChange}
        />
        {errors.password ? <p style={{color: "red"}}>{errors.password}</p> : null}
        <button type="submit">CLAIM YOUR FREE TRIAL</button>
      </form>
    </>
  )
}

export default App
