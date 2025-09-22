"use client"

export default function Page() {
  const year = new Date().getFullYear()

  return (
    <main style={{ fontFamily: "sans-serif", padding: "20px" }}>
      {/* Navbar */}
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px", background: "#22c55e", padding: "12px 20px", borderRadius: "8px" }}>
        <h1 style={{ color: "white" }}>💪 FitLife</h1>
        <nav>
          <a href="#workouts" style={{ margin: "0 12px", color: "white", textDecoration: "none" }}>Workouts</a>
          <a href="#nutrition" style={{ margin: "0 12px", color: "white", textDecoration: "none" }}>Nutrition</a>
          <a href="#contact" style={{ margin: "0 12px", color: "white", textDecoration: "none" }}>Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section style={{ textAlign: "center", marginBottom: "40px" }}>
        <h2 style={{ fontSize: "28px", marginBottom: "10px", color: "#16a34a" }}>🏋️ Welcome to FitLife</h2>
        <p style={{ fontSize: "16px", color: "#374151" }}>
          Your ultimate guide to fitness, nutrition, and a healthy lifestyle.
        </p>
        <img 
          src="https://via.placeholder.com/800x250?text=Fitness+Banner" 
          alt="Fitness Banner" 
          style={{ marginTop: "20px", borderRadius: "10px", width: "100%", maxWidth: "800px" }}
        />
      </section>

      {/* Workouts Section */}
      <section id="workouts" style={{ marginBottom: "40px" }}>
        <h3 style={{ color: "#2563eb", marginBottom: "15px" }}>🔥 Popular Workouts</h3>
        <ul style={{ listStyle: "none", padding: 0, fontSize: "16px" }}>
          <li>🏃 Running & Cardio</li>
          <li>🏋️ Weight Training</li>
          <li>🧘 Yoga & Meditation</li>
          <li>🚴 Cycling</li>
        </ul>
      </section>

      {/* Nutrition Section */}
      <section id="nutrition" style={{ marginBottom: "40px" }}>
        <h3 style={{ color: "#dc2626", marginBottom: "15px" }}>🥗 Nutrition Tips</h3>
        <ul style={{ listStyle: "none", padding: 0, fontSize: "16px" }}>
          <li>🥦 Eat Green Vegetables</li>
          <li>🍎 Fresh Fruits Daily</li>
          <li>🥛 Drink More Water</li>
          <li>🍗 Lean Protein for Strength</li>
        </ul>
      </section>

      {/* Contact Section */}
      <section id="contact" style={{ textAlign: "center", marginBottom: "40px" }}>
        <h3 style={{ color: "#f97316", marginBottom: "10px" }}>📩 Contact Us</h3>
        
        
      </section>

      {/* Footer */}
      <footer style={{ textAlign: "center", fontSize: "14px", color: "#6b7280", marginTop: "30px" }}>
        © {year} FitLife. All rights reserved.
      </footer>
    </main>
  )
}
