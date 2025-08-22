import React from 'react';
import { createUseStyles } from 'react-jss';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Typography,
  Box,
  Chip,
  Divider,
} from '@mui/material';
import Grid from '@mui/material/Grid';
import { Close as CloseIcon } from '@mui/icons-material';
import { useGetPokemon } from '../../hooks/useGetPokemon';

interface PokemonDetailDialogProps {
  open: boolean;
  onClose: () => void;
  pokemonId?: string;
  pokemonName?: string;
}

export const PokemonDetailDialog: React.FC<PokemonDetailDialogProps> = ({
  open,
  onClose,
  pokemonId,
  pokemonName,
}) => {
  const classes = useStyles();
  const { pokemon, loading, error } = useGetPokemon(pokemonId, pokemonName);

  if (loading) {
    return (
      <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
        <DialogContent className={classes.loadingContent}>
          <Typography>Loading Pokemon details...</Typography>
        </DialogContent>
      </Dialog>
    );
  }

  if (error || !pokemon) {
    return (
      <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
        <DialogContent className={classes.errorContent}>
          <Typography color="error">
            Error loading Pokemon details. Please try again.
          </Typography>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle className={classes.dialogTitle}>
        <Box display="flex" alignItems="center" justifyContent="space-between">
          <Box display="flex" alignItems="center" gap={2}>
            <img 
              src={pokemon.image} 
              alt={pokemon.name} 
              className={classes.pokemonImage}
              onError={(e) => {
                e.currentTarget.src = '/pokeball-white.png';
              }}
            />
            <Box>
              <Typography variant="h4" className={classes.pokemonName}>
                {pokemon.name}
              </Typography>
              <Typography variant="subtitle1" className={classes.pokemonNumber}>
                #{pokemon.number}
              </Typography>
            </Box>
          </Box>
          <IconButton onClick={onClose} className={classes.closeButton}>
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>
      
      <DialogContent className={classes.dialogContent}>
        <div className={classes.gridContainer}>
          {/* Basic Info */}
          <div className={classes.gridItem}>
            <Typography variant="h6" className={classes.sectionTitle}>
              Basic Information
            </Typography>
            <Box className={classes.infoSection}>
              <Typography variant="body2" className={classes.infoLabel}>
                Classification
              </Typography>
              <Typography variant="body1" className={classes.infoValue}>
                {pokemon.classification}
              </Typography>
            </Box>
            
            <Box className={classes.infoSection}>
              <Typography variant="body2" className={classes.infoLabel}>
                Types
              </Typography>
              <Box className={classes.chipContainer}>
                {pokemon.types.map((type, index) => (
                  <Chip 
                    key={index} 
                    label={type} 
                    className={classes.typeChip}
                    size="small"
                  />
                ))}
              </Box>
            </Box>
          </div>

          {/* Stats */}
          <div className={classes.gridItem}>
            <Typography variant="h6" className={classes.sectionTitle}>
              Stats
            </Typography>
            <Box className={classes.infoSection}>
              <Typography variant="body2" className={classes.infoLabel}>
                Max CP
              </Typography>
              <Typography variant="body1" className={classes.infoValue}>
                {pokemon.maxCP}
              </Typography>
            </Box>
            
            <Box className={classes.infoSection}>
              <Typography variant="body2" className={classes.infoLabel}>
                Max HP
              </Typography>
              <Typography variant="body1" className={classes.infoValue}>
                {pokemon.maxHP}
              </Typography>
            </Box>
            
            <Box className={classes.infoSection}>
              <Typography variant="body2" className={classes.infoLabel}>
                Flee Rate
              </Typography>
              <Typography variant="body1" className={classes.infoValue}>
                {(pokemon.fleeRate * 100).toFixed(1)}%
              </Typography>
            </Box>
          </div>

          <div className={classes.fullWidthItem}>
            <Divider className={classes.divider} />
          </div>

          {/* Physical Attributes */}
          <div className={classes.gridItem}>
            <Typography variant="h6" className={classes.sectionTitle}>
              Physical Attributes
            </Typography>
            <Box className={classes.infoSection}>
              <Typography variant="body2" className={classes.infoLabel}>
                Weight
              </Typography>
              <Typography variant="body1" className={classes.infoValue}>
                {pokemon.weight.minimum} - {pokemon.weight.maximum}
              </Typography>
            </Box>
            
            <Box className={classes.infoSection}>
              <Typography variant="body2" className={classes.infoLabel}>
                Height
              </Typography>
              <Typography variant="body1" className={classes.infoValue}>
                {pokemon.height.minimum} - {pokemon.height.maximum}
              </Typography>
            </Box>
          </div>

          {/* Battle Info */}
          <div className={classes.gridItem}>
            <Typography variant="h6" className={classes.sectionTitle}>
              Battle Information
            </Typography>
            
            <Box className={classes.infoSection}>
              <Typography variant="body2" className={classes.infoLabel}>
                Resistant To
              </Typography>
              <Box className={classes.chipContainer}>
                {pokemon.resistant.map((type, index) => (
                  <Chip 
                    key={index} 
                    label={type} 
                    className={classes.resistantChip}
                    size="small"
                  />
                ))}
              </Box>
            </Box>
            
            <Box className={classes.infoSection}>
              <Typography variant="body2" className={classes.infoLabel}>
                Weak Against
              </Typography>
              <Box className={classes.chipContainer}>
                {pokemon.weaknesses.map((type, index) => (
                  <Chip 
                    key={index} 
                    label={type} 
                    className={classes.weaknessChip}
                    size="small"
                  />
                ))}
              </Box>
            </Box>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

const useStyles = createUseStyles(
  {
    dialogTitle: {
      background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)',
      color: '#ffffff',
      padding: '20px 20px 16px 20px',
      borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
      '@media (min-width: 768px)': {
        padding: '32px 32px 24px 32px',
      },
    },
    closeButton: {
      color: '#ffffff',
      '&:hover': {
        background: 'rgba(255, 255, 255, 0.1)',
      },
    },
    dialogContent: {
      padding: '20px',
      background: '#0f172a',
      color: '#ffffff',
      '@media (min-width: 768px)': {
        padding: '32px',
      },
    },
    loadingContent: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '200px',
      color: '#ffffff',
      background: '#0f172a',
    },
    errorContent: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '200px',
      color: '#ef4444',
      background: '#0f172a',
    },
    pokemonImage: {
      width: '80px',
      height: '80px',
      objectFit: 'contain',
      filter: 'drop-shadow(0 8px 16px rgba(0, 0, 0, 0.4))',
      '@media (min-width: 768px)': {
        width: '100px',
        height: '100px',
      },
    },
    pokemonName: {
      fontWeight: '700',
      textTransform: 'capitalize',
      marginBottom: '8px',
      fontSize: '24px',
      textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)',
      '@media (min-width: 768px)': {
        fontSize: '32px',
      },
    },
    pokemonNumber: {
      opacity: '0.7',
      fontWeight: '500',
      fontSize: '16px',
      letterSpacing: '1px',
      '@media (min-width: 768px)': {
        fontSize: '18px',
      },
    },
    sectionTitle: {
      fontWeight: '600',
      marginBottom: '16px',
      color: '#ffffff',
      fontSize: '18px',
      paddingBottom: '6px',
      '@media (min-width: 768px)': {
        marginBottom: '20px',
        fontSize: '20px',
        paddingBottom: '8px',
      },
    },
    infoSection: {
      marginBottom: '10px',
      padding: '12px',
      background: 'rgba(255, 255, 255, 0.05)',
      borderRadius: '8px',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      '@media (min-width: 768px)': {
        marginBottom: '10px',
        padding: '16px',
        borderRadius: '12px',
      },
    },
    infoLabel: {
      color: '#94a3b8',
      fontWeight: '500',
      marginBottom: '8px',
      textTransform: 'uppercase',
      fontSize: '12px',
      letterSpacing: '0.5px',
    },
    infoValue: {
      fontWeight: '500',
      color: '#ffffff',
      fontSize: '14px',
      '@media (min-width: 768px)': {
        fontSize: '16px',
      },
    },
    chipContainer: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '8px',
      '@media (min-width: 768px)': {
        gap: '10px',
      },
    },
    typeChip: {
      background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
      color: '#ffffff',
      fontWeight: '600',
    },
    resistantChip: {
      background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
      color: '#ffffff',
      fontWeight: '600',
    },
    weaknessChip: {
      background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
      color: '#ffffff',
      fontWeight: '600',
    },
    divider: {
      margin: '24px 0',
      borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    gridContainer: {
      display: 'grid',
      gridTemplateColumns: '1fr',
      gap: '16px',
      '@media (min-width: 768px)': {
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '24px',
      },
    },
    gridItem: {
      minWidth: 0,
    },
    fullWidthItem: {
      gridColumn: '1 / -1',
    },
  },
  { name: 'PokemonDetailDialog' }
);
