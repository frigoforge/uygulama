# Frigo Forge

Usta defteri: harcama, bütçe, işler, çalışanlar, taşeron hakedişi. Telefona ve tablete Chrome'dan kurulur.

- `index.html` uygulamanın kendisi
- `bulut.js` giriş ve buluta kayıt, `ayar.js` Firebase bağlantı bilgisi (şifre değildir)
- `sw.js` internetsiz açılmayı sağlar. **Herhangi bir dosya değişince içindeki `SURUM` artırılmalı.**

Kayıtlar burada durmaz; Firebase Firestore'da `data/users/<kullanıcı>/` altında, kişinin kendi girişiyle açılır.
