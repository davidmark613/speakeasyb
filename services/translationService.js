import OpenAI from 'openai';

// Lazy initialization of OpenAI client to ensure env vars are loaded
let openai = null;

function getOpenAIClient() {
  if (!openai) {
    if (!process.env.OPENAI_API_KEY) {
      throw new Error('OPENAI_API_KEY is not set in environment variables');
    }
    openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });
  }
  return openai;
}

// Map language codes to full language names for better translation quality
const languageMap = {
  'en': 'English',
  'es': 'Spanish',
  'fr': 'French',
  'de': 'German',
  'it': 'Italian',
  'pt': 'Portuguese',
  'ru': 'Russian',
  'ja': 'Japanese',
  'ko': 'Korean',
  'zh': 'Chinese',
  'ar': 'Arabic',
  'hi': 'Hindi',
  'he': 'Hebrew',
  'nl': 'Dutch',
  'pl': 'Polish',
  'tr': 'Turkish',
  'sv': 'Swedish',
  'da': 'Danish',
  'fi': 'Finnish',
  'no': 'Norwegian',
  'cs': 'Czech',
  'hu': 'Hungarian',
  'ro': 'Romanian',
  'bg': 'Bulgarian',
  'el': 'Greek',
  'th': 'Thai',
  'vi': 'Vietnamese',
  'id': 'Indonesian',
  'uk': 'Ukrainian',
  'ca': 'Catalan',
  'eu': 'Basque',
  'ga': 'Irish',
  'cy': 'Welsh',
  'mt': 'Maltese',
  'is': 'Icelandic',
  'lv': 'Latvian',
  'lt': 'Lithuanian',
  'et': 'Estonian',
  'sk': 'Slovak',
  'sl': 'Slovenian',
  'hr': 'Croatian',
  'sr': 'Serbian',
  'mk': 'Macedonian',
  'sq': 'Albanian',
  'bs': 'Bosnian',
  'me': 'Montenegrin'
};

/**
 * Get full language name from language code
 */
function getLanguageName(code) {
  return languageMap[code] || code;
}

/**
 * Translate text using OpenAI API
 * @param {string} text - The text to translate
 * @param {string} sourceLanguage - Source language code (e.g., 'en', 'es')
 * @param {string} targetLanguage - Target language code (e.g., 'es', 'fr')
 * @returns {Promise<string>} - The translated text
 */
export async function translateText(text, sourceLanguage, targetLanguage) {
  const sourceLangName = getLanguageName(sourceLanguage);
  const targetLangName = getLanguageName(targetLanguage);

  try {
    const client = getOpenAIClient();
    const response = await client.chat.completions.create({
      model: 'gpt-4o-mini', // Using gpt-4o-mini for cost-effectiveness, can be changed to gpt-4o for better quality
      messages: [
        {
          role: 'system',
          content: `You are a professional translator. Translate the given text from ${sourceLangName} to ${targetLangName}. 
          Preserve the original meaning, tone, and style. Do not add any explanations or additional text, only return the translation.`
        },
        {
          role: 'user',
          content: text
        }
      ],
      temperature: 0.3, // Lower temperature for more consistent translations
      max_tokens: 2000
    });

    const translatedText = response.choices[0]?.message?.content?.trim();
    
    if (!translatedText) {
      throw new Error('No translation received from OpenAI');
    }

    return translatedText;
  } catch (error) {
    console.error('OpenAI API error:', error);
    throw error;
  }
}

