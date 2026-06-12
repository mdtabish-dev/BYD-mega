import exteriorOne from '../../assets/images/exterior-shark-01.webp'
import exteriorTwo from '../../assets/images/exterior-shark-02-left.webp'
import exteriorThree from '../../assets/images/exterior-shark-03-right.webp'
import interiorOne from '../../assets/images/interior-shark-01.webp'
import interiorTwo from '../../assets/images/interior-shark-02-left.webp'
import interiorThree from '../../assets/images/interior-shark-03-right.webp'

const images = [
  { src: exteriorOne, alt: 'BYD Shark exterior front' },
  { src: exteriorTwo, alt: 'BYD Shark exterior side detail' },
  { src: exteriorThree, alt: 'BYD Shark exterior rear detail' },
  { src: interiorOne, alt: 'BYD Shark interior dashboard' },
  { src: interiorTwo, alt: 'BYD Shark interior console' },
  { src: interiorThree, alt: 'BYD Shark interior seat detail' },
]

function Gallery() {
  return (
    <section id="gallery" className="gallery-section">
      <div className="section-heading">
        <h2>Adventure inside-out!</h2>
      </div>
      <div className="gallery-grid">
        {images.map((image, index) => (
          <figure className={index === 0 || index === 3 ? 'wide' : ''} key={image.alt}>
            <img src={image.src} alt={image.alt} />
          </figure>
        ))}
      </div>
    </section>
  )
}

export default Gallery
