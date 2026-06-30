
import { useNavigate } from 'react-router-dom';
import { Button } from '../../../components/comman';



const ContactList = () => {

 const navigate = useNavigate();
 const goToAdd = () => { navigate("/add-contact")};

  return (
     <>
     <div>
           {/*  leftIcon={<UserPlus size={18} />} 
                onClick={() => { resetForm(); setView('form'); }} */}
            <Button variant="gold"  onClick={goToAdd}> Add User </Button>
       

       <h1>Contact list</h1>
    </div>
   </>
  );
};

export default ContactList;