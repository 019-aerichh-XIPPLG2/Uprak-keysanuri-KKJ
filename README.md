# NAMA : KEYSA NURI NURMAHARANI
# KELAS : XI PPLG 2
# ABSEN : 19

# 1. Penjelasan Fetch API
Fetch API adalah fitur modern dalam JavaScript yang digunakan untuk melakukan permintaan data (HTTP request) secara asynchronous ke server, misalnya untuk mengambil data (GET) atau mengirim data (POST) tanpa harus memuat ulang (reload) halaman web.
Aplikasi menggunakan Fetch API untuk mengambil data user dari server JSONPlaceholder.

—Implementasi Fetch API

```js
useEffect(() => {
  const fetchUsers = async () => {
    try {
      const response = await fetch(
        'https://jsonplaceholder.typicode.com/users'
      );

      const data = await response.json();

      setUsers(data);
      setFiltered(data);
      originalUsersRef.current = data;
    } catch (err) {
      setError('Gagal mengambil data');
    } finally {
      setLoading(false);
    }
  };

  fetchUsers();
}, []);
```

—Fungsi Kode

* `fetch()` → tempat mengambil data yang berasal dari API
* `response.json()` → mengganti awalan response menjadi format JSON
* `setUsers()` → save data user
* `setLoading(false)` → membuat loading terhenti
* `try-catch` → memperbaiki error jika API gagal saat dijalankan

---

# 2. Penjelasan Komponen dan fungsinya

1. Navbar.jsx
Navbar adalah komponen React yang menampilkan logo “SosmedApp” dan input pencarian user, di mana input tersebut menggunakan useRef untuk mengambil nilai teks secara langsung dari DOM, lalu mengirimkannya ke parent component melalui fungsi onSearch setiap kali user mengetik atau menekan tombol Enter.

Berguna sebagai : 
* Header aplikasi
* Kolom pencarian
* Statistik jumlah user

```javascript
function Navbar({ onSearch }) {
  const searchRef = useRef(null);
  function handleSearch() {
    const value = searchRef.current.value;
    onSearch(value);
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") {
      handleSearch();
    }
  }
  return (
    <nav className="navbar">
      <span className="logo">SosmedApp</span>
      <div className="search-box">
        <input
          ref={searchRef}
          type="text"
          placeholder="Cari user"
          className="search-input"
          onKeyDown={handleKeyDown}
          onChange={handleSearch}
        />
      </div>
    </nav>
  );
}
```

2. UserCard.jsx
  Berguna sebagai menampilkan informasi user:
  * Nama
  * Username
  * Email
  * Kota
  * Website
  * Perusahaan
  * Tombol **Like** dan **Follow**

Komponen UserCard ini digunakan untuk menampilkan kartu profil user lengkap dengan:
identitas user (nama, username)
info detail (email, kota, website, company)
statistik (posts, followers, likes)
fitur interaksi (like & follow)

```javascript
import React from 'react';
import { useAppContext } from '../context/AppContext';

const pseudoStat = (userId, base, range) =>
  base + ((userId * 37 + base) % range);

const UserCard = ({ user, index }) => {
  const { likedUsers, followedUsers, toggleLike, toggleFollow } =
    useAppContext();

  const isLiked    = likedUsers.has(user.id);
  const isFollowed = followedUsers.has(user.id);

  const posts     = pseudoStat(user.id, 12, 200);
  const followers = pseudoStat(user.id, 48, 1200);
  const likes     = pseudoStat(user.id, 80, 5000) + (isLiked ? 1 : 0);

  const initials = user.name
    .split(' ')
    .slice(0, 2)
    .map(w => w[0])
    .join('')
    .toUpperCase();

  return (
    <div className="user-card">
      <div className="card-header">
        <div className="avatar">{initials}</div>

        <div className="card-info">
          <div className="card-name">{user.name}</div>
          <div className="card-username">@{user.username}</div>
        </div>

        <button
          className={`follow-btn ${isFollowed ? 'following' : ''}`}
          onClick={() => toggleFollow(user.id)}
        >
          {isFollowed ? '✓ Diikuti' : '+ Ikuti'}
        </button>
      </div>

      <div>
        <div className="card-detail">
          <span className="detail-icon">✉️</span>
          <span className="detail-text">{user.email.toLowerCase()}</span>
        </div>
        <div className="card-detail">
          <span className="detail-icon">📍</span>
          <span className="detail-text">{user.address.city}</span>
        </div>
        <div className="card-detail">
          <span className="detail-icon">🌐</span>
          <span className="detail-text">{user.website}</span>
        </div>
        <div className="card-detail">
          <span className="detail-icon">🏢</span>
          <span className="detail-text">{user.company.name}</span>
        </div>
      </div>

      <div className="card-footer">
        <div className="card-stats">
          <div className="stat-item">
            <span className="stat-num">{posts}</span>
            <span className="stat-label">Posts</span>
          </div>
          <div className="stat-item">
            <span className="stat-num">{followers.toLocaleString()}</span>
            <span className="stat-label">Followers</span>
          </div>
          <div className="stat-item">
            <span className="stat-num">{likes.toLocaleString()}</span>
            <span className="stat-label">Likes</span>
          </div>
        </div>

        <button
          className={`like-btn ${isLiked ? 'liked' : ''}`}
          onClick={() => toggleLike(user.id)}
        >
          <span>{isLiked ? '❤️' : '🤍'}</span>
          <span>{isLiked ? 'Liked' : 'Like'}</span>
        </button>
      </div>
    </div>
  );
};
```

3. Footer.jsx
Menampilkan bagian footer/akhir halaman.
Footer ini menampilkan nama aplikasi, tahun sekarang, sumber data API, dan beberapa link informasi seperti Tentang, Privasi, dan Bantuan.
```javascript 
import React from 'react';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-inner">
        <span className="footer-brand">ConnectHub</span>

        <span className="footer-text">
          © {year} · Data dari{' '}
          <a
            href="https://jsonplaceholder.typicode.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'var(--accent-primary)', textDecoration: 'none' }}
          >
            JSONPlaceholder
          </a>
        </span>

        <div className="footer-links">
          <a href="#!" className="footer-link">Tentang</a>
          <a href="#!" className="footer-link">Privasi</a>
          <a href="#!" className="footer-link">Bantuan</a>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
```

# 3. Implementasi React Hook

A. useState
Digunakan untuk menyimpan sebuah data dan mengatur perubahan tampilan.

Contoh:

```js
const [users, setUsers] = useState([]);
const [filtered, setFiltered] = useState([]);
const [searchQuery, setSearchQuery] = useState('');
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);
```

Fungsi:

* Menyimpan data pengguna
* Menyimpan hasil pencarian
* Mengatur loading
* Memperbaiki error

---

B. useEffect
Digunakan untuk menjalankan efek samping seperti fetch API.

Contoh:

```js
useEffect(() => {
  fetchUsers();
}, []);
```

Karena dependency array kosong `[]`, maka efek hanya berjalan sekali saat aplikasi pertama dibuka.

Contoh filter:

```js
useEffect(() => {
  let result = originalUsersRef.current;

  if (searchQuery) {
    result = result.filter(user =>
      user.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase())
    );
  }

  setFiltered(result);
}, [searchQuery]);
```

---

C. useContext
Digunakan untuk mengakses state global tanpa harus mengirim props satu per satu.

Contoh:

```js
const AppContext = createContext(null);

export const useAppContext = () =>
  useContext(AppContext);
```

Penggunaan di komponen:

```js
const {
  likedUsers,
  toggleLike,
  toggleFollow
} = useAppContext();
```

Fungsi:

* Mengelola fitur Like
* Mengelola Follow
* Menampilkan notifikasi

---

D. useRef
Digunakan untuk menyimpan data tanpa membuat masalah re-render.

Contoh:

```js
const originalUsersRef = useRef([]);
```

Digunakan untuk menyimpan data pengguna asli sehingga proses filter tetap akurat.

Contoh di Navbar:

```js
const inputRef = useRef(null);
```

Berfungsi untuk mengakses elemen input secara langsung.

---
