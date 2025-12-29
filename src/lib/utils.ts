export const copyTextToClipboard = (text: string) => {
  const textArea = document.createElement("textarea");
  textArea.value = text;
  textArea.style.position = "fixed";
  textArea.style.left = "-9999px";
  textArea.style.top = "0";
  
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();

  try {
    document.execCommand('copy');
  } catch (err) {
    console.error('Unable to copy to clipboard', err);
  }

  document.body.removeChild(textArea);
};

export const generateRandomPassword = (length: number = 16): string => {
  const charset = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+~`|}{[]:;?><,./-=';
  let ret = '';
  for (let i = 0; i < length; i++) {
    ret += charset.charAt(Math.floor(Math.random() * charset.length));
  }
  return ret;
};

export const INITIAL_DATA = [
  { id: 1, title: 'Google', username: 'alex.dev@gmail.com', password: 'S3curePassword!23', url: 'google.com', category: 'Social', icon: 'G' },
  { id: 2, title: 'Netflix', username: 'alex@family.net', password: 'ChillTime2025#', url: 'netflix.com', category: 'Entertainment', icon: 'N' },
  { id: 3, title: 'GitHub', username: 'coder_alex', password: 'ghp_8374928347', url: 'github.com', category: 'Work', icon: 'H' },
  { id: 4, title: 'Amazon', username: 'alex.shopping', password: 'PrimeDay$2025', url: 'amazon.com', category: 'Shopping', icon: 'A' },
  { id: 5, title: 'Spotify', username: 'music_fan_99', password: 'BassDrop!88', url: 'spotify.com', category: 'Entertainment', icon: 'S' },
];

