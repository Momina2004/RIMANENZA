
import { useEffect, useState } from 'react'
import './App.css'

const API_URL = 'http://127.0.0.1:8000'

const categories = ['All', 'Wood', 'Metal', 'Textile', 'Construction']

const materialIcons = {
  Wood: '🪵',
  Metal: '🔩',
  Textile: '🧵',
  Construction: '🧱',
}

function App() {
  const [materials, setMaterials] = useState([])
  const [activeCategory, setActiveCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  // Material matching state
  const [showMatchForm, setShowMatchForm] = useState(false)
  const [matching, setMatching] = useState(false)
  const [matchResults, setMatchResults] = useState(null)
  const [matchError, setMatchError] = useState('')

  useEffect(() => {
    async function fetchMaterials() {
      try {
        const response = await fetch(`${API_URL}/materials/`)

        if (!response.ok) {
          throw new Error('Could not load materials.')
        }

        const data = await response.json()
        setMaterials(data)
      } catch (err) {
        setError('Unable to load materials. Please check that the backend is running.')
      } finally {
        setLoading(false)
      }
    }

    fetchMaterials()
  }, [])

  async function handleAddMaterial(event) {
    event.preventDefault()
    setSubmitting(true)
    setError('')

    const formData = new FormData(event.target)
    
    const newMaterial = {
      name: formData.get('name'),
      category: formData.get('category'),
      description: formData.get('description') || null,
      quantity: Number(formData.get('quantity')),
      unit: formData.get('unit'),
      location: formData.get('location'),
      price: formData.get('price')
      ? Number(formData.get('price'))
      : null,
      phone: String(formData.get('phone') || '').trim() || null,
    }
    
    try {
      const response = await fetch(`${API_URL}/materials/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newMaterial),
      })

      if (!response.ok) {
        const result = await response.json()
        throw new Error(result.detail?.[0]?.msg || 'Could not add material.')
      }

      const savedMaterial = await response.json()

      setMaterials((previous) => [savedMaterial, ...previous])
      setActiveCategory('All')
      setSearch('')
      setShowForm(false)
      event.target.reset()
    } catch (err) {
      setError(err.message || 'Unable to add material. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  // Find materials matching the user's requirements
  async function handleFindMatches(event) {
    event.preventDefault()
    setMatching(true)
    setMatchError('')
    setMatchResults(null)

    const formData = new FormData(event.target)

    const request = {
      name: formData.get('name'),
      category: formData.get('category'),
      quantity: Number(formData.get('quantity')),
      unit: formData.get('unit'),
      location: formData.get('location'),
    }

    try {
      const response = await fetch(`${API_URL}/materials/match`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(request),
      })

      if (!response.ok) {
        throw new Error('Could not find matching materials.')
      }

      const data = await response.json()
      setMatchResults(data)
    } catch (err) {
      setMatchError(err.message || 'Unable to find matches.')
    } finally {
      setMatching(false)
    }
  }

  const filteredMaterials = materials.filter((material) => {
    const matchesCategory =
      activeCategory === 'All' || material.category === activeCategory

    const matchesSearch =
      material.name.toLowerCase().includes(search.toLowerCase())

    return matchesCategory && matchesSearch
  })

  return (
    <div className="app">
      <nav className="navbar">
        <a className="brand" href="#">RIMANENZA<span>.</span></a>

        <div className="nav-links">
          <a href="#browse">Browse Materials</a>
          <a href="#find-matches">Find Matches</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#about">About</a>
        </div>

        <a className="nav-button" href="#list-material">
          List a Material ↗
        </a>
      </nav>

      <main>
        {/* Hero section */}
        <section className="hero">
          <div className="hero-content">
            <span className="eyebrow">♻ THE FUTURE OF MATERIAL REUSE</span>
            <h1>Waste less.<br />Create <span>more.</span></h1>

            <p className="hero-description">
              Give leftover materials a second life. Discover useful resources,
              connect with suppliers, and turn unused materials into new possibilities.
            </p>

            <div className="hero-actions">
              <a href="#browse" className="primary-button">
                Explore Materials ↗
              </a>
              <a href="#how-it-works" className="secondary-button">
                How it works
              </a>
            </div>

            <div className="hero-note">
              <span className="status-dot"></span>
              A smarter way to reuse resources.
            </div>
          </div>

          <div className="hero-art">
            <div className="art-circle"></div>
            <div className="art-card art-card-one">♻️<span>Reuse</span></div>
            <div className="art-card art-card-two">🌱<span>Renew</span></div>
            <div className="art-center">R<span>.</span></div>
            <div className="art-caption">
              Materials deserve<br />a second chance.
            </div>
          </div>
        </section>

        {/* Statistics */}
        <section className="stats">
          <div><strong>01</strong><span>Discover materials</span></div>
          <div><strong>02</strong><span>Connect with suppliers</span></div>
          <div><strong>03</strong><span>Give resources a new life</span></div>
        </section>

        {/* Browse materials */}
        <section className="browse-section" id="browse">
          <div className="section-heading">
            <div>
              <span className="eyebrow">THE MATERIAL EXCHANGE</span>
              <h2>Find your next <span>resource.</span></h2>
              <p>Explore leftover materials available for reuse.</p>
            </div>

            <a href="#list-material" className="text-link">
              Have materials to share? ↗
            </a>
          </div>

          <div className="search-box">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search materials..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <div className="categories">
            {categories.map((category) => (
              <button
                key={category}
                className={
                  activeCategory === category ? 'category active' : 'category'
                }
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="material-grid">
            {loading && <p>Loading materials...</p>}

            {!loading && error && (
              <p className="empty-state">{error}</p>
            )}

            {!loading && !error && filteredMaterials.map((material) => (
              <article className="material-card" key={material.id}>
                <div className="material-image">
                  <span>{materialIcons[material.category] || '♻️'}</span>
                  <small>{material.category}</small>
                </div>

                <div className="material-info">
                  <h3>{material.name}</h3>
                  <p>{material.quantity} {material.unit} available</p>

                  <div className="material-footer">
                    <span>📍 {material.location}</span>
                    <strong>
                      {material.phone && (
                        <a
                        className="contact-button"
                        href={`https://wa.me/${material.phone.replace(/\D/g, '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        >
                          Contact Supplier on WhatsApp ↗
                          </a>
                        )}
                    </strong>
                  </div>
                </div>
              </article>
            ))}

            {!loading && !error && filteredMaterials.length === 0 && (
              <p className="empty-state">
                No materials found. Try another search.
              </p>
            )}
          </div>
        </section>

        {/* Find matching materials */}
        <section className="match-section" id="find-matches">
          <div className="section-heading">
            <div>
              <span className="eyebrow">SMART MATERIAL MATCHING</span>
              <h2>Looking for something <span>specific?</span></h2>
              <p>
                Tell us what you need. RIMANENZA will search available materials
                that match your requirements.
              </p>
            </div>
          </div>

          {!showMatchForm ? (
            <button
              className="primary-button"
              onClick={() => {
                setShowMatchForm(true)
                setMatchResults(null)
                setMatchError('')
              }}
            >
              Find Matching Materials ↗
            </button>
          ) : (
            <div className="match-form-container">
              <form onSubmit={handleFindMatches}>
                <input
                  name="name"
                  placeholder="What material are you looking for? (e.g. Steel)"
                  required
                  minLength="2"
                />

                <select name="category" required defaultValue="">
                  <option value="" disabled>Select category</option>
                  <option value="Wood">Wood</option>
                  <option value="Metal">Metal</option>
                  <option value="Textile">Textile</option>
                  <option value="Construction">Construction</option>
                </select>

                <input
                  name="quantity"
                  type="number"
                  placeholder="Required quantity"
                  min="0.01"
                  step="any"
                  required
                />

                <input
                  name="unit"
                  placeholder="Unit (e.g. kg, sheets, rolls)"
                  required
                />

                <input
                  name="location"
                  placeholder="Your location (e.g. Karachi)"
                  required
                />

                <button
                  type="submit"
                  className="primary-button"
                  disabled={matching}
                >
                  {matching ? 'Finding Matches...' : 'Search for Materials ↗'}
                </button>

                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => {
                    setShowMatchForm(false)
                    setMatchResults(null)
                    setMatchError('')
                  }}
                >
                  Cancel
                </button>
              </form>

              {matchError && (
                <p className="empty-state">{matchError}</p>
              )}

              {matchResults !== null && (
                <div className="match-results">
                  <h3>Matching Materials</h3>

                  {matchResults.length === 0 ? (
                    <p className="empty-state">
                      No matching materials found. Try changing your requirements.
                    </p>
                  ) : (
                    <div className="material-grid">
                      {matchResults.map((material) => (
                        <article className="material-card" key={material.id}>
                          <div className="material-image">
                            <span>{materialIcons[material.category] || '♻️'}</span>
                            <small>{material.category}</small>
                          </div>

                          <div className="material-info">
                            <h3>{material.name}</h3>
                            <p>
                              {material.quantity} {material.unit} available
                            </p>

                            {material.description && (
                              <p>{material.description}</p>
                            )}

                            {material.phone && (
                              <a
                              className="contact-button"
                              href={`https://wa.me/${material.phone.replace(/\D/g, '')}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              >
                                Contact Supplier on WhatsApp ↗
                                </a>
                              )}

                            <div className="material-footer">
                              <span>📍 {material.location}</span>
                              <strong>
                                {material.price == null
                                  ? 'Price on request'
                                  : `Rs. ${Number(material.price).toLocaleString('en-PK')}`}
                              </strong>
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </section>

        {/* How it works */}
        <section className="how-section" id="how-it-works">
          <span className="eyebrow">SIMPLE BY DESIGN</span>
          <h2>Three steps. <span>One better future.</span></h2>

          <div className="steps">
            <article>
              <span>01</span>
              <h3>Discover</h3>
              <p>Browse available leftover materials from suppliers and businesses.</p>
            </article>

            <article>
              <span>02</span>
              <h3>Connect</h3>
              <p>Find materials that fit your needs and connect with their providers.</p>
            </article>

            <article>
              <span>03</span>
              <h3>Reuse</h3>
              <p>Give unused resources another purpose instead of letting them go to waste.</p>
            </article>
          </div>
        </section>

        {/* Add material */}
        <section className="cta-section" id="list-material">
          {showForm ? (
            <div>
              <span className="eyebrow">SHARE YOUR RESOURCES</span>
              <h2>List a Material</h2>
              <p>Enter the details of the leftover material you want to share.</p>

              <form onSubmit={handleAddMaterial}>
                <input
                  name="name"
                  placeholder="Material name"
                  required
                  minLength="2"
                />

                <select name="category" required defaultValue="">
                  <option value="" disabled>Select category</option>
                  <option value="Wood">Wood</option>
                  <option value="Metal">Metal</option>
                  <option value="Textile">Textile</option>
                  <option value="Construction">Construction</option>
                </select>

                <textarea
                  name="description"
                  placeholder="Description (optional)"
                />

                <input
                  name="quantity"
                  type="number"
                  placeholder="Quantity"
                  min="0.01"
                  step="any"
                  required
                />

                <input
                  name="unit"
                  placeholder="Unit (e.g. sheets, kg, rolls)"
                  required
                />

                <input
                  name="location"
                  placeholder="Location (e.g. Karachi)"
                  required
                />

                <input
                  name="price"
                  type="number"
                  placeholder="Price in Rs. (optional)"
                  min="0"
                  step="any"
                />

                <input
                  name="phone"
                  type="tel"
                  placeholder="WhatsApp number (e.g. 923001234567)"
                  pattern="[0-9+ ]{10,20}"
                  title="Enter a valid WhatsApp number"
                />

                <button
                  type="submit"
                  className="primary-button"
                  disabled={submitting}
                >
                  {submitting ? 'Submitting...' : 'Submit Material ↗'}
                </button>

                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>
              </form>
            </div>
          ) : (
            <>
              <div>
                <span className="eyebrow">BE PART OF THE CHANGE</span>
                <h2>Have something<br />left over?</h2>
                <p>Someone else might be looking for exactly what you have.</p>
              </div>

              <button
                className="primary-button"
                onClick={() => setShowForm(true)}
              >
                Start sharing ↗
              </button>
            </>
          )}
        </section>
      </main>

      <footer id="about">
        <a className="brand" href="#">RIMANENZA<span>.</span></a>
        <p>Turning leftovers into opportunities.</p>
        <span>© 2026 RIMANENZA</span>
      </footer>
    </div>
  )
}

export default App
