import React from 'react';
import { useForm } from 'react-hook-form';
import { addEvent } from '../service/api';
 
 
const AddHook = ({ onPostAdded }) => {
  const { register, handleSubmit, reset } = 
  useForm({resolver: zodResolver(EventSchema)});
 
  const onSubmit = async (data) => {
    await addEvent(data);
    onPostAdded();
    reset();
  };
 
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('name')} placeholder="Name is required" />
      <textarea {...register('description')} placeholder="Description" required />
      <input {...register('price')} placeholder="Price" type="number" />
      <input {...register('nbTickets')} placeholder="Nb Tickets" type="number" />
      <input {...register('nbParticipants')} placeholder="Nb Participants" type="number" />
      <input {...register('img')} placeholder="Image URL" />
      <button type="submit">Ajouter</button>
    </form>
  );
};
 
export default AddPostForm;