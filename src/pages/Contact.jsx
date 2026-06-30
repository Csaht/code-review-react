

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import { Button, Input, Select, Card } from '../../../components/common';
import Stepper from '../../../components/common/Stepper';
import { useAppStore, useAuthStore } from '../../../store';
import { authAPI } from '../../../services';
import styles from './AddMenu.module.css';

const MENU_TYPE_STEPS = [
  { id: 'master', label: 'Master Menu', description: 'Top level menu' },
  { id: 'main', label: 'Main Menu', description: 'Parent category' },
  { id: 'sub', label: 'Sub Menu', description: 'Child item' },
];

const AddMenu = () => {
  const { addNotification, triggerMenuRefresh } = useAppStore();
  const { token, user } = useAuthStore();
  const [formData, setFormData] = useState({
    menuType: 'master',
    menuName: '',
    description: '',
    role: '',
    parentMasterMenu: '',
    parentMainMenu: '',
    processType: '',
    fileName: '',
  });
  const [loading, setLoading] = useState(false);
  const [roles, setRoles] = useState([]);
  const [rolesData, setRolesData] = useState([]);
  const [processTypesData, setProcessTypesData] = useState([]);

  
  

  


  

 

  useEffect(() => {
    if (token) {
     
    }
  }, [token]);

  

 

  return (
    <div className={styles.page}>
       {abc}
    </div>
  );
};

export default AddMenu;
