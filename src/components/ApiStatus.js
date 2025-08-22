import React, { useState, useEffect } from 'react';
import { SPOONACULAR_CONFIG } from '../config/api';

const ApiStatus = React.memo(() => {
  const [apiStatus, setApiStatus] = useState('checking');
  const [lastCheck, setLastCheck] = useState(null);
  const [apiData, setApiData] = useState(null);

  const checkApiStatus = async () => {
    try {
      setApiStatus('checking');
      
      // Tester l'endpoint qui fonctionne : recipes/complexSearch
      const response = await fetch(`${SPOONACULAR_CONFIG.BASE_URL}/recipes/complexSearch?apiKey=${SPOONACULAR_CONFIG.API_KEY}&query=burger&number=1`);
      
      console.log('Test API - Statut:', response.status);
      
      if (response.ok) {
        const data = await response.json();
        console.log('Test API - Données reçues:', data);
        setApiData(data);
        setApiStatus('working');
      } else if (response.status === 402) {
        setApiStatus('quota-exceeded');
      } else if (response.status === 401) {
        setApiStatus('invalid-key');
      } else {
        setApiStatus('error');
      }
    } catch (error) {
      console.error('Erreur lors de la vérification de l\'API:', error);
      setApiStatus('error');
    }
    
    setLastCheck(new Date());
  };

  useEffect(() => {
    checkApiStatus();
  }, []);

  const getStatusIcon = () => {
    switch (apiStatus) {
      case 'working':
        return '🟢';
      case 'checking':
        return '🟡';
      case 'quota-exceeded':
        return '🟠';
      case 'invalid-key':
        return '🔴';
      case 'error':
        return '🔴';
      default:
        return '⚪';
    }
  };

  const getStatusText = () => {
    switch (apiStatus) {
      case 'working':
        return 'API Spoonacular fonctionnelle';
      case 'checking':
        return 'Vérification de l\'API...';
      case 'quota-exceeded':
        return 'Quota API épuisé';
      case 'invalid-key':
        return 'Clé API invalide';
      case 'error':
        return 'Erreur de connexion';
      default:
        return 'Statut inconnu';
    }
  };

  const formatLastCheck = () => {
    if (!lastCheck) return '';
    return lastCheck.toLocaleTimeString('fr-FR');
  };

  return (
    <div className="api-status">
      <div className="api-status-header">
        <div className="api-status-indicator">
          <span className="status-icon">{getStatusIcon()}</span>
          <span className="status-text">{getStatusText()}</span>
        </div>
        <button onClick={checkApiStatus} className="retry-button" disabled={apiStatus === 'checking'}>
          🔄 Actualiser
        </button>
      </div>
      
      {apiStatus === 'working' && apiData && (
        <div className="api-info">
          <div className="api-info-item">
            <strong>Endpoint testé:</strong> recipes/complexSearch
          </div>
          <div className="api-info-item">
            <strong>Résultats reçus:</strong> {apiData.results?.length || 0} recettes
          </div>
          <div className="api-info-item">
            <strong>Dernière vérification:</strong> {formatLastCheck()}
          </div>
          {apiData.results?.[0] && (
            <div className="api-info-item">
              <strong>Exemple de recette:</strong> {apiData.results[0].title}
            </div>
          )}
        </div>
      )}
      
      {apiStatus === 'quota-exceeded' && (
        <div className="api-warning">
          ⚠️ Le quota quotidien de l'API Spoonacular a été atteint. L'application utilise les données mockées.
        </div>
      )}
      
      {apiStatus === 'invalid-key' && (
        <div className="api-error">
          ❌ Clé API Spoonacular invalide. Vérifiez la configuration dans src/config/api.js
        </div>
      )}
      
      {apiStatus === 'error' && (
        <div className="api-error">
          ❌ Erreur de connexion à l'API Spoonacular. L'application utilise les données mockées.
        </div>
      )}
    </div>
  );
});

export default ApiStatus;
