import { getAudiosData } from '../../src/lib/getData';

// Declaramos allMusic no objeto window para torná-la globalmente acessível
window.allMusic = [];

// Carrega os dados da API
async function loadMusicData() {
  try {
    const audioData = await getAudiosData();
    // Mapeia os dados da API para o formato esperado pelo player
    window.allMusic = audioData.map(audio => ({
      name: audio.title,
      artist: audio.description || '',
      img: audio.thumbnail || 'default-card',
      src: audio.audio,
      category: audio.category
    }));
    
    // Dispara um evento customizado para notificar que os dados foram carregados
    window.dispatchEvent(new CustomEvent('musicDataLoaded'));
  } catch (error) {
    console.error('Erro ao carregar dados de áudio:', error);
  }
}

// Carrega os dados assim que o arquivo é executado
loadMusicData();

// Exporta a função para recarregar os dados se necessário
export { loadMusicData };

window.addEventListener('musicDataLoaded', () => {
  // Código que depende dos dados de música
  console.log('Dados de música carregados:', window.allMusic);
});
