# Formik + Yup Registration Form

Modern React teknolojileri kullanılarak geliştirilmiş, tam özellikli kullanıcı kayıt formu.

## 🚀 Özellikler

- ✅ **Form Validasyon**: Yup ile güçlü validasyon kuralları
- 📧 **Email Validation**: Geçerli email formatı kontrolü
- 🔒 **Password Matching**: Şifre onayı kontrolü
- 📊 **Real-time Validation**: Anlık hata mesajları
- 🎨 **Modern UI**: CSS ile şık tasarım
- ⚡ **Fast Development**: Formik ile hızlı form yönetimi

## 🛠️ Teknolojiler

- **React 19** - Modern React hooks
- **Formik** - Form state yönetimi
- **Yup** - Schema validation
- **Vite** - Hızlı geliştirme ortamı

## 📦 Kurulum

```bash
# Repository'yi klonlayın
git clone https://github.com/emreolmez26/formik-yup-registration-form.git

# Proje dizinine gidin
cd formik-yup-registration-form

# Bağımlılıkları yükleyin
npm install

# Geliştirme sunucusunu başlatın
npm run dev
```

## 🎯 Form Alanları

- **Email**: Geçerli email formatı gerekli
- **Age**: Pozitif sayı olmalı
- **Password**: Minimum 6 karakter
- **Confirm Password**: Şifreler eşleşmeli
- **Terms**: Kullanıcı sözleşmesi onayı

## 📁 Proje Yapısı

```
src/
├── components/
│   └── RegisterForm.jsx    # Ana kayıt formu
├── schemas/
│   └── RegisterFormSchemas.jsx # Yup validasyon şemaları
├── App.jsx                 # Ana uygulama
├── App.css                # Form stilleri
└── main.jsx               # Uygulama giriş noktası
```

## 🔧 Validasyon Kuralları

```javascript
// Email Validation
email: Yup.string()
  .email('Invalid email format')
  .required('Email is required')

// Age Validation  
age: Yup.number()
  .min(0, 'Age must be a positive number')
  .required('Age is required')

// Password Validation
password: Yup.string()
  .min(6, 'Password must be at least 6 characters')
  .required('Password is required')

// Confirm Password Validation
confirmPassword: Yup.string()
  .oneOf([Yup.ref('password'), null], 'Passwords must match')
  .required('Confirm Password is required')

// Terms Validation
terms: Yup.boolean()
  .oneOf([true], 'You must accept the terms and conditions')
  .required('You must accept the terms and conditions')
```

## 🎨 CSS Özellikleri

- **Responsive Design**: Mobil uyumlu tasarım
- **Modern Color Scheme**: Mavi tonlu profesyonel görünüm
- **Error Styling**: Kırmızı hata mesajları
- **Smooth Transitions**: Kullanıcı dostu geçişler

## 🚀 Kullanım

1. **Form Alanlarını Doldurun**: Tüm alanları geçerli verilerle doldurun
2. **Hata Mesajlarını Kontrol Edin**: Anlık validasyon ile hataları göreceksiniz
3. **Şartları Kabul Edin**: Kullanıcı sözleşmesini onaylayın
4. **Kayıt Olun**: Submit butonuna tıklayarak formu gönderin

## 🤝 Katkıda Bulunma

1. Fork yapın
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Değişikliklerinizi commit edin (`git commit -m 'Add some amazing feature'`)
4. Branch'inizi push edin (`git push origin feature/amazing-feature`)
5. Pull Request oluşturun

## 📝 Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

## 👨‍💻 Geliştirici

**Emre Ölmez** - [GitHub](https://github.com/emreolmez26)

---

⭐ Bu projeyi beğendiyseniz star vermeyi unutmayın!
