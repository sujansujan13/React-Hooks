const ListView = () => {
  const destinations = [
    "Everest Base Camp",
    "Annapurna Circuit",
    "Langtang Valley",
  ];

  return (
    <ul className="mt-4 space-y-2">
      {destinations.map((place) => (
        <li
          key={place}
          className="p-4 bg-white shadow rounded-lg border-l-4 border-blue-500"
        >
          {place}
        </li>
      ))}
    </ul>
  );
};

export default ListView;
