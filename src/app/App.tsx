import React from 'react';
import { createUseStyles } from 'react-jss';
import { BrowserRouter, Routes, Route, useParams, useNavigate, useLocation } from 'react-router-dom';
import { LayoutProvider } from '../contexts';
import { Nav } from '../components';
import { ApolloProvider } from '@apollo/client';
import { client } from './client';
import { ListPage, Home } from '../screens';
import { PokemonDetailDialog } from '../components';

// Wrapper component to handle Pokemon detail route
const PokemonDetailWrapper = () => {
  const { pokemonId, pokemonName } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const handleClose = () => {
    navigate('/pokemon');
  };

  return (
    <div>
      <ListPage />
      <PokemonDetailDialog
        open={true}
        onClose={handleClose}
        pokemonId={pokemonId}
        pokemonName={pokemonName}
      />
    </div>
  );
};

function App() {
  const classes = useStyles();
  return (
    <ApolloProvider client={client}>
      <LayoutProvider>
        <div className={classes.root}>
          <BrowserRouter>
            <Nav />
            <div className={classes.content}>
              <div className={classes.scrollableArea}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/pokemon" element={<ListPage />} />
                  <Route path="/pokemon/:pokemonId" element={<PokemonDetailWrapper />} />
                  <Route path="/pokemon/name/:pokemonName" element={<PokemonDetailWrapper />} />
                </Routes>
              </div>
            </div>
          </BrowserRouter>
        </div>
      </LayoutProvider>
    </ApolloProvider>
  );
}

const useStyles = createUseStyles(
  {
    root: {
      background: '#171E2b',
      minHeight: '100vh',
      minWidth: '100vw',
      height: '100%',
      width: '100%',
      display: 'flex',
    },
    content: {
      flex: '1',
      overflow: 'hidden',
      position: 'relative',
    },
    scrollableArea: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      overflow: 'auto',
    },
  },
  { name: 'App' }
);

export default App;
