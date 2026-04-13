function PokemonCard({ displayName, dexNumber, imageUrl, stats, types, dexNumberFormatted }) {
    return (
        <div className="pokemon-card">
            <h4>{dexNumberFormatted}</h4>
            <h3>{displayName}</h3>
            <img src={imageUrl} alt={displayName} />
            {/* Add more fields like types and stats below */}
            <div className="types">
                {types.map((type, index) => (
                    <span key={index} className={`type-badge ${type.toLowerCase()}`}>
                        {type}
                    </span>
                ))}
            </div>
            <div className="stats">
                <ul>
                    <li>Total: {stats.total}</li>
                    <li>HP: {stats.hp}</li>
                    <li>Attack: {stats.attack}</li>
                    <li>Defense: {stats.defense}</li>
                    <li>Sp. Atk: {stats.specialAttack}</li>
                    <li>Sp. Def: {stats.specialDefense}</li>
                    <li>Speed: {stats.speed}</li>
                </ul>
            </div>
        </div>
    );
}
export default PokemonCard;
