export default function Place({ title, imageSrc, imageAlt }) {
  return (
    <li key="the place id" className="place-item">
      <button>
        <img src={imageSrc} alt={imageAlt} />
        <h3>{title}</h3>
      </button>
    </li>
  );
}
