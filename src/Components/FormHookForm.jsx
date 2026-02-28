 import { useForm } from "react-hook-form";
  function FormHookForm() {
     const {
         register,
         handleSubmit,
         formState: { errors }, 
     } = useForm();
 
     const onSubmit = (data) => {
         console.log(data);  
     };
 
     return (
         <div style={{ border: "2px solid green", padding: "20px", margin: "10px" }}>
             <h2> Avec React Hook Form</h2>
             <form onSubmit={handleSubmit(onSubmit)}> {/* 👈 pas de e.preventDefault() */}
 
                 <label>Nom</label>
                 <input
                     type="text"
                     {...register("name", { required: "Le nom est obligatoire" })} // 👈 validation intégrée
                 />
                 {errors.name && <p style={{ color: "red" }}>{errors.name.message}</p>}
 
                 <label>Email</label>
                 <input
                     type="email"
                     {...register("email", { required: "L'email est obligatoire" })}
                 />
                 {errors.email && <p style={{ color: "red" }}>{errors.email.message}</p>}
 
                 <label>Age</label>
                 <input
                     type="number"
                     {...register("age", {
                         required: "L'age est obligatoire",
                         min: { value: 18, message: "Vous devez avoir 18 ans !" },
                     })}
                 />
                 {errors.age && <p style={{ color: "red" }}>{errors.age.message}</p>}
 
                 <button type="submit">Envoyer</button>
             </form>
         </div>
     );
 }
 export default FormHookForm; 