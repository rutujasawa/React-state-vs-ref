import { useCallback, useEffect, useRef, useState } from 'react'
function Login() {

    const [data, setData] = useState({ name: "", password: "", email: "", number: "" })

    // eslint-disable-next-line no-unused-vars
    const handleChange = (e: { target: { name: any; value: any } }) => {
        const { name, value } = e.target
        setData({ ...data, [name]: value })
    }
    const referArray = useRef([]);
    useEffect(() => {
        console.log("re-rendered");
    });
    const setRef = useCallback((ref: any) => ref && referArray.current.push(ref), []);

    return (
        <>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', width: '200px', margin: '0 auto', marginTop: '50px' }}>

                {/* <input type="name" placeholder=" Enter name" onChange={handleChange} name='name'/>
        <input type="password" placeholder="Enter password..." onChange={handleChange} name="password"/>
        <input type="email" placeholder="Enter email..." onChange={handleChange} name="email"/>
        <input type="age" placeholder="Enter age..." onChange={handleChange} name="age"/> */}

                <input type="text" name="username" id="" ref={setRef} />
                <input type="text" name="password" id="" ref={setRef} />
                <input type="text" name="confim" id="" ref={setRef} />
                <input type="text" name="mobileNumber" id="" ref={setRef} />
                <input type="text" name="name" id="" ref={setRef} />

      <button
        onClick={() => {
          console.log(referArray.current);
        }}
      >
        Submit
      </button>
            </div>

        </>
    )
}

export default Login
