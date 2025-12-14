// // import React from 'react';
// import axios from 'axios';
// import { useState } from 'react';
// import React from 'react';

// export default function AddUser() {

//     const [user, setUser] = React.useState({
//         name: "",
//         username: "",
//         email: ""
//     }); 

//     const {name, username, email} = user;

//     const onInputChange = (e) => {
//         setUser({...user, [e.target.name]: e.target.value});
//     }   

//     const onSubmit = async (e) => {
//         e.preventDefault();
//         await axios.post("http://localhost:8080/users", user);
//         // navigate to home page
//     }

//   return (
//     <div className='container'>
//         <div className='row'>
//             <div className='col-md-6 offset-md3 border rounded py-4 mt-2 shadow'>
//                 <h2 className='text-center m-4'>Register User</h2>
//                 <p>This is the Add User page of the CRUD application.</p>
//                 <div className='mb-3'>
//                     <label htmlFor='Name' className='form-label'>Name</label>
//                     <input type={'text'} className='form-control' placeholder='Enter your name' value={name} onChange={(e)=> onInputChange(e)}/>
//                 </div>
//                 <div className='mb-3'>
//                     <label htmlFor='Username' className='form-label'>Username</label>
//                     <input type={'text'} className='form-control' placeholder='Enter your username' value={username} />
//                 </div>
//                 <div className='mb-3'>
//                     <label htmlFor='Email' className='form-label'>Email</label>
//                     <input type={'email'} className='form-control' placeholder='Enter your email' value={email}/>
//                 </div>
//                 <button type='submit' className='btn btn-outline-primary'>Submit</button>
//                 <button type='reset' className='btn btn-outline-danger mx-2'>Cancel</button>
//             </div>
//         </div>
//     </div>
//   )
// }



import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function AddUser() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    username: "",
    email: ""
  });

  const { name, username, email } = user;

  const onInputChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:8080/users", user);
    navigate("/"); // redirect to home page after successful add
  };

  const onCancel = () => {
    navigate("/"); // navigate back home on cancel
  };

  return (
    <div className="container">
      <div className="row">
        <div className="col-md-6 offset-md-3 border rounded p-4 mt-2 shadow">
          <h2 className="text-center m-4">Register User</h2>
          <p className="text-center text-secondary">
            This is the Add User page of the CRUD application.
          </p>

          <form onSubmit={onSubmit}>
            {/* Name */}
            <div className="mb-3">
              <label htmlFor="Name" className="form-label">
                Name
              </label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter your name"
                name="name"
                value={name}
                onChange={onInputChange}
                required
              />
            </div>

            {/* Username */}
            <div className="mb-3">
              <label htmlFor="Username" className="form-label">
                Username
              </label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter your username"
                name="username"
                value={username}
                onChange={onInputChange}
                required
              />
            </div>

            {/* Email */}
            <div className="mb-3">
              <label htmlFor="Email" className="form-label">
                Email
              </label>
              <input
                type="email"
                className="form-control"
                placeholder="Enter your email"
                name="email"
                value={email}
                onChange={onInputChange}
                required
              />
            </div>

            {/* Buttons */}
            <button type="submit" className="btn btn-outline-primary">
              Submit
            </button>
            <button
              type="button"
              className="btn btn-outline-danger mx-2"
              onClick={onCancel}
            >
              Cancel
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}



// import React, { useState } from 'react';

// export default function AddUser() {
//   const [formData, setFormData] = useState({
//     name: '',
//     username: '',
//     email: ''
//   });

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("User Details Submitted:", formData);
//     // You can later add API call here to save data in backend
//   };

//   const handleCancel = () => {
//     setFormData({
//       name: '',
//       username: '',
//       email: ''
//     });
//   };

//   return (
//     <div className="flex justify-center items-center min-h-screen bg-gray-100">
//       <form
//         onSubmit={handleSubmit}
//         className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md"
//       >
//         <h2 className="text-2xl font-semibold mb-6 text-center text-gray-700">
//           Add New User
//         </h2>

//         {/* Name Field */}
//         <div className="mb-4">
//           <label className="block text-gray-600 mb-2" htmlFor="name">
//             Name
//           </label>
//           <input
//             type="text"
//             id="name"
//             name="name"
//             value={formData.name}
//             onChange={handleChange}
//             placeholder="Enter full name"
//             className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
//             required
//           />
//         </div>

//         {/* Username Field */}
//         <div className="mb-4">
//           <label className="block text-gray-600 mb-2" htmlFor="username">
//             Username
//           </label>
//           <input
//             type="text"
//             id="username"
//             name="username"
//             value={formData.username}
//             onChange={handleChange}
//             placeholder="Enter username"
//             className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
//             required
//           />
//         </div>

//         {/* Email Field */}
//         <div className="mb-6">
//           <label className="block text-gray-600 mb-2" htmlFor="email">
//             Email
//           </label>
//           <input
//             type="email"
//             id="email"
//             name="email"
//             value={formData.email}
//             onChange={handleChange}
//             placeholder="Enter email address"
//             className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
//             required
//           />
//         </div>

//         {/* Buttons */}
//         <div className="flex justify-between">
//           <button
//             type="submit"
//             className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition-all"
//           >
//             Submit
//           </button>

//           <button
//             type="button"
//             onClick={handleCancel}
//             className="bg-gray-400 hover:bg-gray-500 text-white px-5 py-2 rounded-lg transition-all"
//           >
//             Cancel
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// }
