import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

function usePagination(items, pageSize) {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(items.length / pageSize);

  // Clamp page so it never exceeds totalPages (e.g. after unfavouriting)
  const safePage = Math.min(page, totalPages || 1);
  const paginated = items.slice((safePage - 1) * pageSize, safePage * pageSize);

  return { paginated, page: safePage, setPage, totalPages };
}

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [properties, setProperties] = useState([]);
  const [favouriteIds, setFavouriteIds] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [togglingId, setTogglingId] = useState(null);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [userRes, propertiesRes, favouritesRes] = await Promise.all([
          api.get("/users/me"),
          api.get("/properties"),
          api.get("/favourites"),
        ]);

        setUser(userRes.data);
        setProperties(propertiesRes.data.properties);

        const ids = new Set(favouritesRes.data.map((fav) => fav._id));
        setFavouriteIds(ids);
      } catch (err) {
        console.error("FETCH ERROR:", err);
        setError("Failed to load dashboard. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchAll();
  }, []);

  const toggleFavourite = async (propertyId) => {
    const isFav = favouriteIds.has(propertyId);
    setTogglingId(propertyId);

    try {
      if (isFav) {
        await api.delete(`/favourites/${propertyId}`);
        setFavouriteIds((prev) => {
          const next = new Set(prev);
          next.delete(propertyId);
          return next;
        });
      } else {
        await api.post(`/favourites/${propertyId}`);
        setFavouriteIds((prev) => new Set(prev).add(propertyId));
      }
    } catch (err) {
      alert(err.response?.data?.message || "Could not update favourites");
    } finally {
      setTogglingId(null);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const favouriteProperties = properties.filter((p) => favouriteIds.has(p._id));
  const otherProperties = properties.filter((p) => !favouriteIds.has(p._id));

  const favPagination = usePagination(favouriteProperties, 3);
  const propPagination = usePagination(otherProperties, 6);

  if (loading) return <div style={styles.center}>Loading dashboard...</div>;
  if (error) return <div style={styles.center}>{error}</div>;

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div>
          <h2 style={{ margin: 0 }}>Buyer Portal</h2>
        </div>
        <div style={styles.userInfo}>
          <span>
            <strong>{user?.name}</strong>{" "}
            <span style={styles.role}>{user?.role}</span>
          </span>
          <button style={styles.logoutBtn} onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>

      <main style={styles.main}>
        <section style={styles.section}>
          <h3>My Favourites ({favouriteIds.size})</h3>
          {favouriteProperties.length === 0 ? (
            <p style={styles.empty}>
              No favourites yet. Browse properties below!
            </p>
          ) : (
            <>
              <div style={styles.grid}>
                {favPagination.paginated.map((p) => (
                  <PropertyCard
                    key={p._id}
                    property={p}
                    isFav={true}
                    onToggle={toggleFavourite}
                    isToggling={togglingId === p._id}
                  />
                ))}
              </div>
              <Pagination pagination={favPagination} />
            </>
          )}
        </section>

        <section style={styles.section}>
          <h3>All Properties ({otherProperties.length})</h3>
          <div style={styles.grid}>
            {propPagination.paginated.map((p) => (
              <PropertyCard
                key={p._id}
                property={p}
                isFav={false}
                onToggle={toggleFavourite}
                isToggling={togglingId === p._id}
              />
            ))}
          </div>
          <Pagination pagination={propPagination} />
        </section>
      </main>
    </div>
  );
}

function PropertyCard({ property, isFav, onToggle, isToggling }) {
  return (
    <div style={styles.card}>
      <div style={styles.cardHeader}>
        <h4 style={{ margin: 0 }}>{property.title}</h4>
        <span style={styles.price}>${property.price?.toLocaleString()}</span>
      </div>
      <p style={styles.location}>{property.location}</p>
      {property.description && (
        <p style={styles.description}>{property.description}</p>
      )}
      <button
        style={{
          ...styles.favBtn,
          backgroundColor: isFav ? "#fee2e2" : "#f0f9ff",
          color: isFav ? "#dc2626" : "#2563eb",
          borderColor: isFav ? "#fca5a5" : "#93c5fd",
        }}
        onClick={() => onToggle(property._id)}
        disabled={isToggling}
      >
        {isToggling ? "..." : isFav ? "Unfavourite" : "Favourite"}
      </button>
    </div>
  );
}

function Pagination({ pagination }) {
  const { page, setPage, totalPages } = pagination;
  if (totalPages <= 1) return null;

  return (
    <div style={styles.pagination}>
      <button
        style={styles.pageBtn}
        onClick={() => setPage((p) => p - 1)}
        disabled={page === 1}
      >
        Prev
      </button>
      <span style={styles.pageInfo}>
        Page {page} of {totalPages}
      </span>
      <button
        style={styles.pageBtn}
        onClick={() => setPage((p) => p + 1)}
        disabled={page === totalPages}
      >
        Next
      </button>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#f0f2f5",
    fontFamily: "Arial, sans-serif",
  },
  header: {
    backgroundColor: "#fff",
    padding: "1rem 2rem",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
  },
  userInfo: { display: "flex", alignItems: "center", gap: "1rem" },
  role: {
    backgroundColor: "#dbeafe",
    color: "#1d4ed8",
    padding: "2px 8px",
    borderRadius: "999px",
    fontSize: "0.75rem",
    fontWeight: "bold",
    textTransform: "uppercase",
  },
  logoutBtn: {
    padding: "0.4rem 1rem",
    backgroundColor: "#fee2e2",
    color: "#dc2626",
    border: "1px solid #fca5a5",
    borderRadius: "8px",
    cursor: "pointer",
  },
  main: { padding: "2rem", maxWidth: "1100px", margin: "0 auto" },
  section: { marginBottom: "2.5rem" },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
    gap: "1rem",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: "12px",
    padding: "1.25rem",
    boxShadow: "0 2px 10px rgba(0,0,0,0.07)",
    display: "flex",
    flexDirection: "column",
  },
  cardHeader: {
    display: "flex",
    flexDirection: "column",
    gap: "0.25rem",
    marginBottom: "0.5rem",
  },
  price: { color: "#16a34a", fontWeight: "bold", fontSize: "1rem" },
  location: { color: "#666", fontSize: "0.875rem", margin: "0.25rem 0" },
  description: {
    color: "#555",
    fontSize: "0.875rem",
    margin: "0.5rem 0",
    lineHeight: 1.5,
  },
  favBtn: {
    marginTop: "auto",
    padding: "0.5rem 1rem",
    border: "1px solid",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
    width: "100%",
  },
  center: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    fontSize: "1.1rem",
    color: "#555",
  },
  empty: { color: "#999", fontStyle: "italic" },
  pagination: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "1rem",
    marginTop: "1rem",
  },
  pageBtn: {
    padding: "0.4rem 1rem",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    backgroundColor: "#fff",
    cursor: "pointer",
    fontWeight: "bold",
  },
  pageInfo: {
    color: "#555",
    fontSize: "0.9rem",
  },
};
