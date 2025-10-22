import React, { useState } from 'react';
import { 
  Container, Paper, TextField, Button, Box, Typography,
  FormControl, InputLabel, Select, MenuItem, FormLabel, 
  Chip, CircularProgress, Alert, Grid, Card, CardContent
} from '@mui/material';
import { 
  Person, Phone, LocationOn, School, Work,
  Celebration, Email, Badge, Favorite, FavoriteBorder,
  Security, MilitaryTech, Public, EmojiFlags // آیکون‌های جایگزین
} from '@mui/icons-material';
import { FaHeart, FaStar, FaRegPaperPlane, FaGem, FaUser, FaUserAlt } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { styled } from '@mui/material/styles';

// استایل‌های زیبا با تم صورتی-بنفش-طلایی
const MainContainer = styled(Container)(({ theme }) => ({
  background: 'linear-gradient(135deg, #ec4899 0%, #a855f7 50%, #f59e0b 100%)',
  minHeight: '100vh',
  padding: '20px',
  fontFamily: 'Vazir, Tahoma, sans-serif',
  direction: 'rtl',
}));

const MainPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(4),
  borderRadius: '20px',
  background: 'linear-gradient(145deg, rgba(255, 255, 255, 0.98) 0%, rgba(255, 245, 250, 0.95) 100%)',
  border: '1px solid rgba(255, 255, 255, 0.8)',
  boxShadow: '0 15px 35px rgba(168, 85, 247, 0.15)',
  fontFamily: 'Vazir, Tahoma, sans-serif',
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '3px',
    background: 'linear-gradient(90deg, #ec4899, #a855f7, #f59e0b)',
    animation: 'shimmer 6s linear infinite'
  },
  '@keyframes shimmer': {
    '0%': { transform: 'translateX(-100%)' },
    '100%': { transform: 'translateX(100%)' }
  }
}));

const BeautifulTextField = styled(TextField)(({ theme, error }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: '12px',
    background: 'rgba(255, 255, 255, 0.9)',
    border: error ? '2px solid #f44336' : '2px solid rgba(236, 72, 153, 0.2)',
    transition: 'all 0.4s ease',
    '&:hover': {
      background: 'rgba(255, 255, 255, 1)',
      border: error ? '2px solid #f44336' : '2px solid rgba(236, 72, 153, 0.4)',
      transform: 'translateY(-1px)',
      boxShadow: error ? '0 5px 15px rgba(244, 67, 54, 0.1)' : '0 5px 15px rgba(236, 72, 153, 0.1)'
    },
    '&.Mui-focused': {
      background: 'rgba(255, 255, 255, 1)',
      border: error ? '2px solid #f44336' : '2px solid #ec4899',
      boxShadow: error ? '0 0 0 3px rgba(244, 67, 54, 0.1)' : '0 0 0 3px rgba(236, 72, 153, 0.1)',
      transform: 'translateY(-1px)'
    },
    '& input': {
      padding: '14px 16px',
      fontFamily: 'Vazir, Tahoma, sans-serif',
      fontSize: '16px',
      color: '#7c2d8d',
      fontWeight: '500',
      textAlign: 'right',
    },
    '& textarea': {
      padding: '14px 16px',
      fontFamily: 'Vazir, Tahoma, sans-serif',
      color: '#7c2d8d',
      fontWeight: '500',
      textAlign: 'right',
    },
  },
  '& .MuiInputLabel-root': {
    fontFamily: 'Vazir, Tahoma, sans-serif',
    color: error ? '#f44336' : '#a855f7',
    fontSize: '14px',
    fontWeight: 'bold',
    right: 0,
    left: 'auto',
    transform: 'translate(-14px, 16px) scale(1)',
    '&.Mui-focused, &.MuiFormLabel-filled': {
      transform: 'translate(-14px, -8px) scale(0.8)',
      color: error ? '#f44336' : '#ec4899',
      background: 'linear-gradient(180deg, #fff 50%, #fff5fa 50%)',
      padding: '0 8px',
      borderRadius: '8px',
      fontWeight: 'bold'
    }
  }
}));

const StyledCard = styled(Card)(({ theme }) => ({
  borderRadius: '16px',
  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 240, 245, 0.9) 100%)',
  border: '1px solid rgba(236, 72, 153, 0.15)',
  boxShadow: '0 8px 25px rgba(168, 85, 247, 0.1)',
  marginBottom: theme.spacing(3),
  transition: 'all 0.4s ease',
  '&:hover': {
    transform: 'translateY(-3px)',
    boxShadow: '0 12px 30px rgba(236, 72, 153, 0.15)'
  }
}));

const GlowButton = styled(Button)(({ theme }) => ({
  background: 'linear-gradient(45deg, #ec4899 0%, #a855f7 50%, #f59e0b 100%)',
  borderRadius: '25px',
  padding: '16px 50px',
  fontSize: '1.1rem',
  fontFamily: 'Vazir, Tahoma, sans-serif',
  fontWeight: 'bold',
  color: 'white',
  boxShadow: '0 8px 25px rgba(236, 72, 153, 0.3)',
  position: 'relative',
  overflow: 'hidden',
  transition: 'all 0.4s ease',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: '0 12px 30px rgba(236, 72, 153, 0.4)',
    background: 'linear-gradient(45deg, #db2777 0%, #9333ea 50%, #d97706 100%)',
  }
}));

// کامپوننت جدید برای وضعیت تأهل - طراحی زیبا
const MaritalStatusSelector = ({ value, onChange, error }) => {
  return (
    <Box>
      <FormLabel sx={{ 
        color: error ? '#f44336' : '#ec4899', 
        fontFamily: 'Vazir, Tahoma, sans-serif', 
        mb: 2, 
        fontSize: '16px',
        fontWeight: 'bold',
        display: 'block'
      }}>
        وضعیت تأهل {error && '•'}
      </FormLabel>
      <Box sx={{ 
        display: 'flex', 
        gap: 2,
        flexWrap: 'wrap'
      }}>
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Box
            onClick={() => onChange('single')}
            sx={{
              padding: '20px 25px',
              borderRadius: '15px',
              background: value === 'single' 
                ? 'linear-gradient(135deg, #ec4899, #a855f7)'
                : error ? 'rgba(244, 67, 54, 0.1)' : 'rgba(255, 255, 255, 0.8)',
              border: value === 'single' 
                ? '2px solid transparent'
                : error ? '2px solid #f44336' : '2px solid rgba(236, 72, 153, 0.3)',
              color: value === 'single' ? 'white' : error ? '#f44336' : '#7c2d8d',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              minWidth: '110px',
              textAlign: 'center',
              boxShadow: value === 'single' 
                ? '0 5px 15px rgba(236, 72, 153, 0.3)'
                : '0 3px 10px rgba(0, 0, 0, 0.05)',
              '&:hover': {
                background: value === 'single' 
                  ? 'linear-gradient(135deg, #db2777, #9333ea)'
                  : error ? 'rgba(244, 67, 54, 0.2)' : 'rgba(236, 72, 153, 0.1)',
                transform: 'translateY(-2px)'
              }
            }}
          >
            {value === 'single' ? <Favorite sx={{ mb: 1 }} /> : <FavoriteBorder sx={{ mb: 1, color: error ? '#f44336' : '#a855f7' }} />}
            <Typography sx={{ fontFamily: 'Vazir, Tahoma, sans-serif', fontWeight: 'bold', fontSize: '14px' }}>
              مجرد
            </Typography>
          </Box>
        </motion.div>

        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Box
            onClick={() => onChange('married')}
            sx={{
              padding: '20px 25px',
              borderRadius: '15px',
              background: value === 'married' 
                ? 'linear-gradient(135deg, #f59e0b, #ec4899)'
                : error ? 'rgba(244, 67, 54, 0.1)' : 'rgba(255, 255, 255, 0.8)',
              border: value === 'married' 
                ? '2px solid transparent'
                : error ? '2px solid #f44336' : '2px solid rgba(245, 158, 11, 0.3)',
              color: value === 'married' ? 'white' : error ? '#f44336' : '#7c2d8d',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              minWidth: '110px',
              textAlign: 'center',
              boxShadow: value === 'married' 
                ? '0 5px 15px rgba(245, 158, 11, 0.3)'
                : '0 3px 10px rgba(0, 0, 0, 0.05)',
              '&:hover': {
                background: value === 'married' 
                  ? 'linear-gradient(135deg, #d97706, #db2777)'
                  : error ? 'rgba(244, 67, 54, 0.2)' : 'rgba(245, 158, 11, 0.1)',
                transform: 'translateY(-2px)'
              }
            }}
          >
            {value === 'married' ? <Favorite sx={{ mb: 1 }} /> : <FavoriteBorder sx={{ mb: 1, color: error ? '#f44336' : '#f59e0b' }} />}
            <Typography sx={{ fontFamily: 'Vazir, Tahoma, sans-serif', fontWeight: 'bold', fontSize: '14px' }}>
              متأهل
            </Typography>
          </Box>
        </motion.div>
      </Box>
    </Box>
  );
};

// کامپوننت جدید برای جنسیت - طراحی زیبا
const GenderSelector = ({ value, onChange, error }) => {
  return (
    <Box>
      <FormLabel sx={{ 
        color: error ? '#f44336' : '#ec4899', 
        fontFamily: 'Vazir, Tahoma, sans-serif', 
        mb: 2, 
        fontSize: '16px',
        fontWeight: 'bold',
        display: 'block'
      }}>
        جنسیت {error && '•'}
      </FormLabel>
      <Box sx={{ 
        display: 'flex', 
        gap: 2,
        flexWrap: 'wrap'
      }}>
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Box
            onClick={() => onChange('male')}
            sx={{
              padding: '20px 25px',
              borderRadius: '15px',
              background: value === 'male' 
                ? 'linear-gradient(135deg, #667eea, #764ba2)'
                : error ? 'rgba(244, 67, 54, 0.1)' : 'rgba(255, 255, 255, 0.8)',
              border: value === 'male' 
                ? '2px solid transparent'
                : error ? '2px solid #f44336' : '2px solid rgba(102, 126, 234, 0.3)',
              color: value === 'male' ? 'white' : error ? '#f44336' : '#7c2d8d',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              minWidth: '110px',
              textAlign: 'center',
              boxShadow: value === 'male' 
                ? '0 5px 15px rgba(102, 126, 234, 0.3)'
                : '0 3px 10px rgba(0, 0, 0, 0.05)',
              '&:hover': {
                background: value === 'male' 
                  ? 'linear-gradient(135deg, #5a6fd8, #6a4190)'
                  : error ? 'rgba(244, 67, 54, 0.2)' : 'rgba(102, 126, 234, 0.1)',
                transform: 'translateY(-2px)'
              }
            }}
          >
            <FaUserAlt style={{ fontSize: '28px', marginBottom: '8px', color: value === 'male' ? 'white' : error ? '#f44336' : '#667eea' }} />
            <Typography sx={{ fontFamily: 'Vazir, Tahoma, sans-serif', fontWeight: 'bold', fontSize: '14px' }}>
              آقا
            </Typography>
          </Box>
        </motion.div>

        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Box
            onClick={() => onChange('female')}
            sx={{
              padding: '20px 25px',
              borderRadius: '15px',
              background: value === 'female' 
                ? 'linear-gradient(135deg, #ec4899, #a855f7)'
                : error ? 'rgba(244, 67, 54, 0.1)' : 'rgba(255, 255, 255, 0.8)',
              border: value === 'female' 
                ? '2px solid transparent'
                : error ? '2px solid #f44336' : '2px solid rgba(236, 72, 153, 0.3)',
              color: value === 'female' ? 'white' : error ? '#f44336' : '#7c2d8d',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              minWidth: '110px',
              textAlign: 'center',
              boxShadow: value === 'female' 
                ? '0 5px 15px rgba(236, 72, 153, 0.3)'
                : '0 3px 10px rgba(0, 0, 0, 0.05)',
              '&:hover': {
                background: value === 'female' 
                  ? 'linear-gradient(135deg, #db2777, #9333ea)'
                  : error ? 'rgba(244, 67, 54, 0.2)' : 'rgba(236, 72, 153, 0.1)',
                transform: 'translateY(-2px)'
              }
            }}
          >
            <FaUser style={{ fontSize: '28px', marginBottom: '8px', color: value === 'female' ? 'white' : error ? '#f44336' : '#ec4899' }} />
            <Typography sx={{ fontFamily: 'Vazir, Tahoma, sans-serif', fontWeight: 'bold', fontSize: '14px' }}>
              خانم
            </Typography>
          </Box>
        </motion.div>
      </Box>
    </Box>
  );
};

// کامپوننت جدید برای وضعیت سربازی - با آیکون جایگزین
const MilitaryStatusSelector = ({ value, onChange, error }) => {
  return (
    <Box>
      <FormLabel sx={{ 
        color: error ? '#f44336' : '#f59e0b', 
        fontFamily: 'Vazir, Tahoma, sans-serif', 
        mb: 2, 
        fontSize: '16px',
        fontWeight: 'bold',
        display: 'block'
      }}>
        وضعیت خدمت سربازی {error && '•'}
      </FormLabel>
      <Box sx={{ 
        display: 'flex', 
        gap: 2,
        flexWrap: 'wrap',
        justifyContent: 'flex-start'
      }}>
        {[
          { value: 'completed', label: 'انجام شده', color: '#10b981', icon: <Security /> },
          { value: 'exempt', label: 'معاف', color: '#f59e0b', icon: <EmojiFlags /> },
          { value: 'studying', label: 'در حال تحصیل', color: '#667eea', icon: <School /> },
          { value: 'notStarted', label: 'انجام نشده', color: '#ec4899', icon: <Public /> }
        ].map((option) => (
          <motion.div key={option.value} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Box
              onClick={() => onChange(option.value)}
              sx={{
                padding: '15px 20px',
                borderRadius: '12px',
                background: value === option.value 
                  ? `linear-gradient(135deg, ${option.color}, ${option.color}99)`
                  : error ? 'rgba(244, 67, 54, 0.1)' : 'rgba(255, 255, 255, 0.8)',
                border: value === option.value 
                  ? '2px solid transparent'
                  : error ? '2px solid #f44336' : `2px solid ${option.color}40`,
                color: value === option.value ? 'white' : error ? '#f44336' : '#7c2d8d',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                minWidth: '120px',
                textAlign: 'center',
                boxShadow: value === option.value 
                  ? `0 5px 15px ${option.color}40`
                  : '0 3px 10px rgba(0, 0, 0, 0.05)',
                '&:hover': {
                  background: value === option.value 
                    ? `linear-gradient(135deg, ${option.color}, ${option.color}99)`
                    : error ? 'rgba(244, 67, 54, 0.2)' : `${option.color}10`,
                  transform: 'translateY(-2px)'
                }
              }}
            >
              <Box sx={{ mb: 1, fontSize: '24px' }}>
                {option.icon}
              </Box>
              <Typography sx={{ fontFamily: 'Vazir, Tahoma, sans-serif', fontWeight: 'bold', fontSize: '13px' }}>
                {option.label}
              </Typography>
            </Box>
          </motion.div>
        ))}
      </Box>
    </Box>
  );
};

const RegistrationForm = () => {
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', age: '', gender: '', maritalStatus: '', nationalCode: '',
    education: '', job: '', militaryStatus: '',
    email: '', phone: '', address: ''
  });
  
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const validateField = (name, value) => {
    let error = '';
    
    switch (name) {
      case 'firstName':
      case 'lastName':
        if (!value.trim()) error = 'این فیلد الزامی است';
        else if (value.length < 2) error = 'حداقل ۲ کاراکتر لازم است';
        break;
      case 'age':
        if (!value) error = 'این فیلد الزامی است';
        else if (value < 18 || value > 100) error = 'سن باید بین ۱۸ تا ۱۰۰ باشد';
        break;
      case 'nationalCode':
        if (!value) error = 'این فیلد الزامی است';
        else if (!/^\d{10}$/.test(value)) error = 'کد ملی باید ۱۰ رقمی باشد';
        break;
      case 'phone':
        if (!value) error = 'این فیلد الزامی است';
        else if (!/^09\d{9}$/.test(value)) error = 'شماره تلفن باید با ۰۹ شروع شود و ۱۱ رقمی باشد';
        break;
      case 'email':
        if (!value) error = 'این فیلد الزامی است';
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) error = 'فرمت ایمیل نامعتبر است';
        break;
      case 'gender':
        if (!value) error = 'انتخاب جنسیت الزامی است';
        break;
      case 'maritalStatus':
        if (!value) error = 'انتخاب وضعیت تأهل الزامی است';
        break;
      case 'militaryStatus':
        if (formData.gender === 'male' && !value) error = 'برای آقایان انتخاب وضعیت سربازی الزامی است';
        break;
      default:
        break;
    }
    
    return error;
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // اعتبارسنجی بلادرنگ
    const error = validateField(field, value);
    setErrors(prev => ({
      ...prev,
      [field]: error
    }));
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const inputs = document.querySelectorAll('input, textarea, select');
      const current = e.target;
      const currentIndex = Array.from(inputs).indexOf(current);
      
      if (currentIndex < inputs.length - 1) {
        inputs[currentIndex + 1].focus();
      }
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    Object.keys(formData).forEach(field => {
      const error = validateField(field, formData[field]);
      if (error) {
        newErrors[field] = error;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      setSubmitting(true);
      await new Promise(resolve => setTimeout(resolve, 2000));
      setSubmitting(false);
      setSuccess(true);
    }
  };

  if (success) {
    return (
      <MainContainer maxWidth="md" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <MainPaper>
          <Box sx={{ textAlign: 'center', py: 6 }}>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 100, damping: 15, duration: 1 }}
            >
              <Box sx={{ 
                background: 'linear-gradient(135deg, #ec4899, #a855f7)',
                borderRadius: '50%',
                width: '100px',
                height: '100px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mx: 'auto',
                mb: 3,
              }}>
                <FaStar style={{ fontSize: '40px', color: 'white' }} />
              </Box>
            </motion.div>
            
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              <Typography variant="h3" sx={{ 
                background: 'linear-gradient(45deg, #ec4899, #a855f7)',
                backgroundClip: 'text',
                textFillColor: 'transparent',
                fontFamily: 'Vazir, Tahoma, sans-serif',
                fontWeight: 'bold',
                mb: 2
              }}>
                ثبت‌نام موفق! 🎉
              </Typography>
              
              <Typography variant="h6" sx={{ 
                color: '#a855f7',
                fontFamily: 'Vazir, Tahoma, sans-serif',
                mb: 4,
              }}>
                به خانواده ما خوش آمدید
              </Typography>
            </motion.div>
          </Box>
        </MainPaper>
      </MainContainer>
    );
  }

  return (
    <MainContainer maxWidth="lg">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <MainPaper>
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.6 }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2 }}>
                <FaGem style={{ fontSize: '32px', color: '#ec4899', marginLeft: '10px' }} />
                <Typography variant="h4" sx={{ 
                  background: 'linear-gradient(45deg, #ec4899, #a855f7)',
                  backgroundClip: 'text',
                  textFillColor: 'transparent',
                  fontFamily: 'Vazir, Tahoma, sans-serif',
                  fontWeight: 'bold',
                }}>
                  فرم ثبت‌نام
                </Typography>
              </Box>
            </motion.div>
            <Typography variant="h6" sx={{ 
              color: '#a855f7',
              fontFamily: 'Vazir, Tahoma, sans-serif',
              fontWeight: '500',
            }}>
              لطفا اطلاعات خود را وارد کنید
            </Typography>
          </Box>

          {/* اطلاعات هویتی */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <StyledCard>
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, justifyContent: 'flex-start' }}>
                  <Person sx={{ color: '#ec4899', ml: 2, fontSize: '28px' }} />
                  <Typography variant="h5" sx={{ 
                    color: '#ec4899',
                    fontFamily: 'Vazir, Tahoma, sans-serif',
                    fontWeight: 'bold'
                  }}>
                    اطلاعات شخصی
                  </Typography>
                </Box>
                
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <BeautifulTextField
                      fullWidth
                      label="نام"
                      value={formData.firstName}
                      onChange={(e) => handleInputChange('firstName', e.target.value)}
                      onKeyDown={handleKeyDown}
                      error={!!errors.firstName}
                      helperText={errors.firstName}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <BeautifulTextField
                      fullWidth
                      label="نام خانوادگی"
                      value={formData.lastName}
                      onChange={(e) => handleInputChange('lastName', e.target.value)}
                      onKeyDown={handleKeyDown}
                      error={!!errors.lastName}
                      helperText={errors.lastName}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <BeautifulTextField
                      fullWidth
                      label="سن"
                      type="number"
                      value={formData.age}
                      onChange={(e) => handleInputChange('age', e.target.value)}
                      onKeyDown={handleKeyDown}
                      error={!!errors.age}
                      helperText={errors.age}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <BeautifulTextField
                      fullWidth
                      label="کد ملی"
                      value={formData.nationalCode}
                      onChange={(e) => handleInputChange('nationalCode', e.target.value.replace(/\D/g, ''))}
                      onKeyDown={handleKeyDown}
                      error={!!errors.nationalCode}
                      helperText={errors.nationalCode}
                      inputProps={{ maxLength: 10 }}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <GenderSelector
                      value={formData.gender}
                      onChange={(value) => handleInputChange('gender', value)}
                      error={!!errors.gender}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <MaritalStatusSelector
                      value={formData.maritalStatus}
                      onChange={(value) => handleInputChange('maritalStatus', value)}
                      error={!!errors.maritalStatus}
                    />
                  </Grid>
                </Grid>
              </CardContent>
            </StyledCard>
          </motion.div>

          {/* اطلاعات تحصیلی و شغلی */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <StyledCard>
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, justifyContent: 'flex-start' }}>
                  <School sx={{ color: '#a855f7', ml: 2, fontSize: '28px' }} />
                  <Typography variant="h5" sx={{ 
                    color: '#a855f7',
                    fontFamily: 'Vazir, Tahoma, sans-serif',
                    fontWeight: 'bold'
                  }}>
                    اطلاعات تحصیلی و شغلی
                  </Typography>
                </Box>
                
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <BeautifulTextField
                      fullWidth
                      label="تحصیلات"
                      value={formData.education}
                      onChange={(e) => handleInputChange('education', e.target.value)}
                      onKeyDown={handleKeyDown}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <BeautifulTextField
                      fullWidth
                      label="شغل"
                      value={formData.job}
                      onChange={(e) => handleInputChange('job', e.target.value)}
                      onKeyDown={handleKeyDown}
                    />
                  </Grid>
                  {formData.gender === 'male' && (
                    <Grid item xs={12}>
                      <MilitaryStatusSelector
                        value={formData.militaryStatus}
                        onChange={(value) => handleInputChange('militaryStatus', value)}
                        error={!!errors.militaryStatus}
                      />
                      {errors.militaryStatus && (
                        <Typography color="error" sx={{ mt: 1, fontFamily: 'Vazir, Tahoma, sans-serif', fontSize: '12px' }}>
                          {errors.militaryStatus}
                        </Typography>
                      )}
                    </Grid>
                  )}
                </Grid>
              </CardContent>
            </StyledCard>
          </motion.div>

          {/* اطلاعات تماس */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            <StyledCard>
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, justifyContent: 'flex-start' }}>
                  <Email sx={{ color: '#f59e0b', ml: 2, fontSize: '28px' }} />
                  <Typography variant="h5" sx={{ 
                    color: '#f59e0b',
                    fontFamily: 'Vazir, Tahoma, sans-serif',
                    fontWeight: 'bold'
                  }}>
                    اطلاعات تماس
                  </Typography>
                </Box>
                
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <BeautifulTextField
                      fullWidth
                      label="ایمیل"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      onKeyDown={handleKeyDown}
                      error={!!errors.email}
                      helperText={errors.email}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <BeautifulTextField
                      fullWidth
                      label="شماره تلفن"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value.replace(/\D/g, ''))}
                      onKeyDown={handleKeyDown}
                      error={!!errors.phone}
                      helperText={errors.phone}
                      inputProps={{ maxLength: 11 }}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <BeautifulTextField
                      fullWidth
                      label="آدرس"
                      multiline
                      rows={3}
                      value={formData.address}
                      onChange={(e) => handleInputChange('address', e.target.value)}
                      onKeyDown={handleKeyDown}
                    />
                  </Grid>
                </Grid>
              </CardContent>
            </StyledCard>
          </motion.div>

          {/* دکمه ارسال */}
          <Box sx={{ textAlign: 'center', mt: 6 }}>
            <motion.div
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              <GlowButton
                onClick={handleSubmit}
                disabled={submitting}
                startIcon={submitting ? 
                  <CircularProgress size={20} sx={{ color: 'white' }} /> : 
                  <Box sx={{ ml: 1 }}><FaRegPaperPlane /></Box>
                }
                sx={{ gap: 1 }}
              >
                {submitting ? 'در حال ثبت...' : 'ثبت نام نهایی'}
              </GlowButton>
            </motion.div>
            
            {Object.keys(errors).length > 0 && (
              <Alert severity="error" sx={{ mt: 2, borderRadius: '10px', fontFamily: 'Vazir, Tahoma, sans-serif' }}>
                لطفا تمام فیلدهای ضروری را به درستی پر کنید
              </Alert>
            )}
          </Box>
        </MainPaper>
      </motion.div>
    </MainContainer>
  );
};

export default RegistrationForm;