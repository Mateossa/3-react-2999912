
import UserForm from "@/features/users/components/UserForm"
import DeleteCounter from "@/shared/components/DeleteCounter"
import DeleteUseEffect from "@/shared/components/DeleteUseEffect"

export default function App(){
  return (

    <div className="grid grid-cols-1 gap-6 justify-items-center">
      <h1 className="bg-brand-soft text-text-primary text-2xl font-bold">Nombre de su proyecto</h1>

      <div>
          <UserForm/>
      </div>

      <DeleteCounter/>

      <DeleteUseEffect/>      
    </div>    
    
  );  
}



