import React, { useState, useMemo } from 'react';
import { createUseStyles } from 'react-jss';
import { useGetPokemons } from '../../hooks/useGetPokemons';
import { useNavigate } from 'react-router-dom';

export const PokemonList = () => {
  const classes = useStyles();
  const { pokemons, loading } = useGetPokemons();
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const filteredPokemons = useMemo(() => {
    if (!searchTerm.trim()) return pokemons;
    
    return pokemons.filter(pokemon => 
      pokemon.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pokemon.number.includes(searchTerm) ||
      pokemon.types.some(type => 
        type.toLowerCase().includes(searchTerm.toLowerCase())
      )
    );
  }, [pokemons, searchTerm]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    card.style.setProperty('--mouse-x', `${x}%`);
    card.style.setProperty('--mouse-y', `${y}%`);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    card.style.setProperty('--mouse-x', '50%');
    card.style.setProperty('--mouse-y', '50%');
  };

  const handlePokemonClick = (pokemonId: string) => {
    navigate(`/pokemon/${pokemonId}`);
  };

  return (
    <div className={classes.root}>
      <div className={classes.searchContainer}>
        <div className={classes.searchBox}>
          <input
            type="text"
            placeholder="Search Pokémon by name, number, or type..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={classes.searchInput}
          />
        </div>
        <div className={classes.searchResults}>
          {searchTerm ? `Found ${filteredPokemons.length} Pokémon` : `Showing ${pokemons.length} Pokémon`}
        </div>
      </div>
      
      {loading && <div className={classes.loading}>Loading...</div>}
      
      <div className={classes.grid}>
        {filteredPokemons.map((pkmn) => (
          <div 
            key={pkmn.id} 
            className={classes.pokemonCard}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onClick={() => handlePokemonClick(pkmn.id)}
          >
            <div className={classes.imageContainer}>
              <img 
                src={pkmn.image} 
                alt={pkmn.name} 
                className={classes.pokemonImage}
                onError={(e) => {
                  e.currentTarget.src = '/pokeball-white.png';
                }}
              />
            </div>
            <div className={classes.pokemonInfo}>
              <div className={classes.pokemonNumber}>#{pkmn.number}</div>
              <div className={classes.pokemonName}>{pkmn.name}</div>
              <div className={classes.typesContainer}>
                {pkmn.types.map((type, index) => (
                  <span key={index} className={classes.typeBadge}>
                    {type}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const useStyles = createUseStyles(
  {
    root: {
      width: '100%',
      padding: '16px',
      boxSizing: 'border-box',
      minHeight: '100vh',
      background: '#171E2b',
      '@media (min-width: 768px)': {
        padding: '32px',
      },
    },
    searchContainer: {
      maxWidth: '1200px',
      margin: '0 auto 32px auto',
      padding: '0 16px',
      '@media (min-width: 768px)': {
        margin: '0 auto 40px auto',
        padding: '0 24px',
      },
    },
    searchBox: {
      position: 'relative',
      maxWidth: '100%',
      margin: '0 auto',
      '@media (min-width: 768px)': {
        maxWidth: '400px',
      },
    },
    searchInput: {
      width: '100%',
      padding: '12px 16px',
      fontSize: '16px',
      borderRadius: '12px',
      background: '#ffffff',
      color: '#333333',
      border: '1px solid #e1e5e9',
      transition: 'border-color 0.2s ease',
      '&::placeholder': {
        color: '#9ca3af',
      },
      '&:focus': {
        outline: 'none',
      },
      '@media (min-width: 768px)': {
        padding: '7px 16px',
        fontSize: '14px',
        borderRadius: '20px',
      },
    },
    searchResults: {
      textAlign: 'center',
      marginTop: '12px',
      fontSize: '12px',
      color: '#9ca3af',
      fontWeight: '400',
      opacity: '0.8',
      '@media (min-width: 768px)': {
        fontSize: '14px',
        marginTop: '16px',
      },
    },
    loading: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '200px',
      fontSize: '18px',
      color: '#ffffff',
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
      gap: '16px',
      maxWidth: '1200px',
      margin: '0 auto',
      '@media (min-width: 768px)': {
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '24px',
      },
      '@media (max-width: 767px)': {
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: '16px',
      },
    },
    pokemonCard: {
      background: '#2a3441',
      borderRadius: '12px',
      padding: '16px',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
      transition: 'all 0.3s ease',
      cursor: 'pointer',
      border: '2px solid transparent',
      position: 'relative',
      overflow: 'hidden',
      '&:hover': {
        transform: 'translateY(-4px)',
      },
      '&::before': {
        content: '""',
        position: 'absolute',
        top: '0',
        left: '0',
        right: '0',
        bottom: '0',
        background: 'radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(74, 144, 226, 0.1) 0%, transparent 50%)',
        opacity: '0',
        transition: 'opacity 0.3s ease',
        pointerEvents: 'none',
        zIndex: '1',
      },
      '&:hover::before': {
        opacity: '1',
      },
      '@media (min-width: 768px)': {
        borderRadius: '16px',
        padding: '20px',
        '&:hover': {
          transform: 'translateY(-8px)',
        },
      },
    },
    imageContainer: {
      display: 'flex',
      justifyContent: 'center',
      marginBottom: '16px',
      position: 'relative',
      zIndex: '2',
    },
    pokemonImage: {
      width: '100px',
      height: '100px',
      objectFit: 'contain',
      filter: 'drop-shadow(0 4px 8px rgba(0, 0, 0, 0.3))',
      transition: 'transform 0.3s ease',
      '@media (min-width: 768px)': {
        width: '120px',
        height: '120px',
      },
    },
    pokemonInfo: {
      textAlign: 'center',
      position: 'relative',
      zIndex: '2',
    },
    pokemonNumber: {
      fontSize: '14px',
      color: '#8b9bb4',
      marginBottom: '8px',
      fontWeight: '500',
    },
    pokemonName: {
      fontSize: '18px',
      fontWeight: '600',
      color: '#ffffff',
      marginBottom: '10px',
      textTransform: 'capitalize',
      '@media (min-width: 768px)': {
        fontSize: '20px',
        marginBottom: '12px',
      },
    },
    typesContainer: {
      display: 'flex',
      justifyContent: 'center',
      gap: '8px',
      flexWrap: 'wrap',
    },
    typeBadge: {
      background: 'linear-gradient(135deg, #4a90e2, #357abd)',
      color: '#ffffff',
      padding: '6px 12px',
      borderRadius: '20px',
      fontSize: '12px',
      fontWeight: '500',
      textTransform: 'capitalize',
      transition: 'all 0.3s ease',
    },
  },
  { name: 'PokemonList' }
);
