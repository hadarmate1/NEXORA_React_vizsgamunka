# NEXORA – vállalati hardverkatalógus és konfigurátor

## Mi van a csomagban?
- Vállalati termékkatalógus 40 géppel (10 laptop, 10 asztali PC, 10 szerver, 10 workstation).
- 70 konfigurátor-alkatrész (10 CPU, 10 alaplap, 10 RAM, 10 videokártya, 10 háttértár, 10 tápegység, 10 ház).
- Visszafogott, hagyományos üzleti megjelenés, termékfotós kártyák és reszponzív elrendezés.
- Regisztráció, bejelentkezés, kijelentkezés, 7 napos adatbázisban tárolt munkamenet.
- Sózott scrypt jelszóhash, a nyers jelszó nem kerül adatbázisba.
- Backend állapotjelzés, amely az adatbázist és a termék/alkatrész darabszámot is ellenőrzi.
- A meglévő rendelések, licencek, fórum, céges profil és konfigurátor API útvonalai megmaradtak.

## 1. Adatbázis beállítása phpMyAdminban

A csomagban lévő `Backend/schema.sql` tartalmazza a teljes adatbázis-struktúrát, az auth táblákat és a demo termékadatokat.

**Meglévő NEXORA adatbázis esetén:**
1. Készíts exportot/mentést a jelenlegi `nexora` adatbázisról.
2. phpMyAdminban válaszd ki a `nexora` adatbázist.
3. Importáld a `Backend/schema.sql` fájlt. A meglévő táblákat nem dobja el; a `CREATE TABLE IF NOT EXISTS` megőrzi őket, a termékek/alkatrészek SKU alapján frissülnek vagy bekerülnek.
4. Ha csak a bejelentkezési táblákat akarod külön létrehozni, importáld a `Backend/migration_auth.sql` fájlt.

**Teljesen új telepítésnél:**
- Importáld a `Backend/schema.sql` fájlt phpMyAdminban. Ez létrehozza a `nexora` adatbázist is.

A meglévő táblák szerkezete a kapott képernyőkép alapján illeszkedik a sémához (products és components mezők). Ha korábbi, eltérő adatbázis-szerkezetet használsz, a migráció előtt ellenőrizd az oszlopokat.

## 2. Backend `.env` fájl

Hozd létre a `Backend/.env` fájlt a helyi XAMPP/MySQL alapbeállításokkal:

```env
PORT=3000
DB_HOST=127.0.0.1
DB_PORT=3307
DB_NAME=nexora
DB_USER=root
DB_PASSWORD=
```

A képernyőképen a MySQL szerver portja `3307`, ezért ezt állítottam be. Ha a MySQL root felhasználójához van jelszó, írd be a `DB_PASSWORD=` után. Ha a te MySQL-ed más porton fut, a `DB_PORT` értékét módosítsd. A `.env` helyi fejlesztői minta, éles szerverre ne töltsd fel.

## 3. Backend indítása

Terminálban:

```bash
cd Backend
npm install
npm start
```

A szerver címe: `http://localhost:3000`
Az adatbázis-ellenőrzés: `http://localhost:3000/api/health`

Siker esetén a health végpont többek között `database: connected`, `products: 40` és `components: 70` értékeket ad vissza. Ha nem ezt látod, ellenőrizd a MySQL futását, a 3307-es portot, a jelszót és azt, hogy importáltad-e a `schema.sql` fájlt.

## 4. Frontend megnyitása

A frontend Vite + React + TypeScript alapú. Külön terminálban:

```bash
cd Frontend
npm install
npm run dev
```

Nyisd meg: http://127.0.0.1:5173 (a backend továbbra is http://localhost:3000/api).
A `npm run build` ellenőrzi a TypeScript kódot és elkészíti a dist mappát.
A meglévő üzleti funkciók és HTML nézetek átmeneti legacy rétegben maradtak; a közös Layout, Navbar, Footer, router, termékrészletek és 404 React komponensek. A régi nézeteket a routerhez kapcsolt LegacyPage aktiválja. A teljes React komponensekre bontás további refaktorálást igényel.

Útvonalak: `/`, `/termekek`, `/termekek/:id`, `/geposszerako`, `/rendeles`, `/licencek`, `/arak`, `/forum`, `/rendeleseim`, `/admin`, `/profil`, valamint a 404 oldal. A termékrészletek a meglévő API-t használják, betöltési és hibaállapottal.

A GitHub feltöltést a saját repositorydban kell elvégezni; a gyökérben lévő .gitignore kizárja a node_modules, dist és .env fájlokat. A csomag nem tartalmaz telepített függőségeket. A környezetben az npm registry nem volt elérhető, így a React build és böngészős/MySQL integrációs teszt nem futott le.

## 5. Fontos megjegyzések
- A termékfotók külső képszolgáltatásról töltődnek, ezért internetkapcsolat szükséges. A képek reprezentatív hardverfotók, nem minden esetben az adott pontos SKU gyártói fotói.
- A fenti `.env` minta XAMPP alapértelmezést feltételez (root, üres jelszó, MySQL 3307). A MySQL-jelszót nem lehetett megállapítani a projektfájlokból, ezért ha nálad be van állítva, neked kell megadni.
- A backend JavaScript szintaktikai ellenőrzése lefutott. A tényleges MySQL-integrációt a te helyi XAMPP adatbázisoddal kell ellenőrizni.

## Jogosultságok és kapcsolatfelvétel (frissítés)

A meglévő adatbázison egyszer futtasd a `Backend/migration_roles_contact.sql` fájlt phpMyAdminban, a `nexora` adatbázist kijelölve. Ez hozzáadja a felhasználói szerepkört, a rendelések tulajdonosát és a kapcsolatfelvételi üzenetek tábláját. A termékkatalógus és a konfigurátor tábláit nem módosítja.

A látogatók bejelentkezés nélkül böngészhetik a katalógust. A rendelések, céges profil és tömeges rendelés bejelentkezéshez kötött. A vállalkozói fiók kizárólag a saját rendeléseit látja. A licenckezelés és az adminisztráció admin szerepkörhöz kötött, a backend minden ilyen API-kérést ellenőriz.

Regisztrációnál admin fiók csak meghívókóddal hozható létre. A `Backend/.env` fájlban az `ADMIN_REGISTRATION_CODE` értékét cseréld le egy saját, titkos kódra. Ezt ne oszd meg vállalkozói felhasználókkal. A korábban létrehozott fiókok alapértelmezett szerepe vállalkozó; meglévő admin fiók kijelöléséhez phpMyAdmin SQL fülén futtasd (a megfelelő e-mail-címmel):

```sql
UPDATE users SET role='admin' WHERE email='sajat-admin@ceg.hu';
```

A kapcsolatfelvételi űrlap a `contact_messages` táblába menti az üzeneteket. Az adminisztrátor az Adminisztráció oldalon tekintheti meg őket.

Megjegyzés: az API végpontok nem titkosak a böngésző számára, de az adminisztrációs adatokhoz csak hitelesített, admin szerepkörű kérés fér hozzá. Az adatbázis-hitelesítő adatokat tartalmazó `.env` kizárólag a szerveren maradjon, éles tárhelyen ne legyen publikus webes mappában.


## V4 felületi frissítés

Ez a verzió a meglévő API- és adatbázis-struktúrát nem módosítja, ezért új SQL migrációt nem kell futtatni. A frontendben megjelent a bejelentkezési ablak bezáró X gombja; az ablak háttérre kattintva és Escape billentyűvel is bezárható. Vendég módban rejtve maradnak az összesített működési mutatók, a rendszerállapot és a pontos készletdarabszámok. A látogatók továbbra is böngészhetik a nyilvános katalógust.

A V4 telepítésekor a Frontend mappa fájljait cseréld le. A Backend mappában lévő `.env` és adatbázis-beállításokat hagyd változatlanul. SQL-futtatás nem szükséges.
