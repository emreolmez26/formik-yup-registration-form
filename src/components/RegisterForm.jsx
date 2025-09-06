import React from 'react'
import { useFormik } from 'formik';
import '../App.css'
import {registerSchema} from '../schemas/RegisterFormSchemas'


function RegisterForm() {

    const {values,errors,handleChange,handleSubmit} = useFormik({
        initialValues: {
            email: '',
            age: '',
            password: '',
            confirmPassword: '',
            terms: false, // terms field'ını ekledim
        },
        validationSchema: registerSchema, // doğru import adı
        onSubmit: (values) => { // onSubmit fonksiyonu eklendi
            console.log('Form submitted:', values);
            alert('Registration successful!');
        }
    });

  return (
    <div>
        <form onSubmit={handleSubmit}>
            <div>
            <label>Email:</label>
            <input type="text" id="email" placeholder='Enter your email' value={values.email} onChange={handleChange} />
            {errors.email && <div className="error">{errors.email}</div>}
            </div>

            <div>
            <label>Age:</label>
            <input type="number" id="age" placeholder='Enter your age' value={values.age} onChange={handleChange} />
            {errors.age && <div className="error">{errors.age}</div>}
            </div>

            <div>
            <label>Password:</label>
            <input type="password" id="password" placeholder='Enter your password' value={values.password} onChange={handleChange} />
            {errors.password && <div className="error">{errors.password}</div>}
            </div>

            <div>
            <label>Confirm Password:</label>
            <input type="password" id="confirmPassword" placeholder='Confirm your password' value={values.confirmPassword} onChange={handleChange} />
            {errors.confirmPassword && <div className="error">{errors.confirmPassword}</div>}
            </div>

            <div >
            <label>Kullanıcı Sözleşmesini Kabul Ediyorum</label>
            <input type="checkbox" id="terms" value={values.terms} onChange={handleChange} />
            {errors.terms && <div className="error">{errors.terms}</div>}
            </div>

            <button className='btn' type="submit" onClick={handleSubmit}>Register</button>

        </form>
    </div>
  )
}

export default RegisterForm