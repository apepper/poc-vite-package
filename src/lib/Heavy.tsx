// import heavyCatImage from './assets/heavy-cat.jpg'
import './heavy.css'

export default function Heavy() {
  return (
    <div
      style={{
        padding: '20px',
        backgroundColor: 'orange',
        margin: '10px 0',
      }}
    >
      <h2>Component Heavy (Lazy Loaded!)</h2>
      <p>This component was loaded dynamically at runtime.</p>
      <img
        // src={heavyCatImage}
        alt="A very heavy cat"
        style={{ maxWidth: '100%', height: 'auto', borderRadius: '10px' }}
      />
    </div>
  )
}
