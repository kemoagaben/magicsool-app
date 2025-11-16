// OpenAI API Service
// Türkiye AI Asistanı - GPT-3.5 Turbo Entegrasyonu

import { API_ENDPOINTS } from '../config/constants';

const OPENAI_CONFIG = {
  apiKey: process.env.REACT_APP_OPENAI_API_KEY || '',
  model: API_ENDPOINTS.OPENAI.model,
  baseURL: 'https://api.openai.com/v1',
};

class OpenAIService {
  constructor() {
    this.isEnabled = API_ENDPOINTS.OPENAI.enabled;
    this.features = API_ENDPOINTS.OPENAI.features;
  }

  /**
   * Chat completion - Genel sohbet için
   */
  async chat(messages, options = {}) {
    if (!this.isEnabled) {
      return this._mockResponse('Merhaba! Size nasıl yardımcı olabilirim?');
    }

    try {
      const response = await fetch(`${OPENAI_CONFIG.baseURL}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${OPENAI_CONFIG.apiKey}`,
        },
        body: JSON.stringify({
          model: OPENAI_CONFIG.model,
          messages: [
            {
              role: 'system',
              content: 'Sen Ayşe Öğretmen, empatik ve destekleyici bir Türk eğitim asistanısın. Türkçe konuşuyorsun ve Türk eğitim sistemine (YKS, LGS, KPSS vb.) hakimsin. Sokratik yöntemle öğrencilere rehberlik ediyorsun.'
            },
            ...messages
          ],
          temperature: options.temperature || 0.7,
          max_tokens: options.maxTokens || 500,
        }),
      });

      const data = await response.json();
      return {
        success: true,
        message: data.choices[0].message.content,
        usage: data.usage,
      };
    } catch (error) {
      console.error('OpenAI API Error:', error);
      return this._mockResponse('Üzgünüm, şu anda bir teknik sorun yaşıyorum. Lütfen daha sonra tekrar dene.');
    }
  }

  /**
   * Soru çözme asistanı
   */
  async solveProblem(problem, subject, options = {}) {
    const prompt = `
Konu: ${subject}
Problem: ${problem}

Lütfen bu problemi adım adım çöz. Sokratik yöntemi kullan:
1. Problemi anla ve bilgileri belirle
2. Hangi yöntem/formül kullanılacak?
3. Adım adım çözüm
4. Sonuç ve doğrulama

Açıklaman Türkçe, net ve öğretici olsun.
    `;

    return this.chat([
      { role: 'user', content: prompt }
    ], { temperature: 0.3, maxTokens: 800 });
  }

  /**
   * Ders planı oluşturma
   */
  async createLessonPlan(topic, level, duration) {
    const prompt = `
Konu: ${topic}
Seviye: ${level}
Süre: ${duration}

Bu konu için detaylı bir ders planı hazırla:
1. Öğrenme hedefleri
2. Ön bilgiler
3. Konu anlatımı (adım adım)
4. Örnekler
5. Pratik soruları
6. Değerlendirme

Plan Türkçe ve Türk eğitim sistemine uygun olsun.
    `;

    return this.chat([
      { role: 'user', content: prompt }
    ], { temperature: 0.7, maxTokens: 1000 });
  }

  /**
   * Soru bankası oluşturma
   */
  async generateQuestions(topic, difficulty, count = 5) {
    const prompt = `
Konu: ${topic}
Zorluk: ${difficulty}
Soru Sayısı: ${count}

Bu konu için ${count} adet çoktan seçmeli soru oluştur. Her soru için:
- Açık ve net soru metni
- 4 şık (A, B, C, D)
- Doğru cevap
- Kısa açıklama

Format: JSON array
Dil: Türkçe
    `;

    return this.chat([
      { role: 'user', content: prompt }
    ], { temperature: 0.8, maxTokens: 1200 });
  }

  /**
   * Motivasyon ve destek mesajları
   */
  async getMotivationalMessage(studentData) {
    const { name, recentScore, targetExam, weakSubjects } = studentData;

    const prompt = `
Öğrenci: ${name}
Son Sınav Skoru: ${recentScore}
Hedef Sınav: ${targetExam}
Zayıf Dersler: ${weakSubjects.join(', ')}

Bu öğrenciye:
1. Empatik ve cesaretlendirici bir mesaj yaz
2. Güçlü yönlerini vurgula
3. Gelişim için öneriler sun
4. Motivasyon artırıcı ol

Ton: Sıcak, destekleyici, iyimser
Dil: Türkçe
Uzunluk: 2-3 paragraf
    `;

    return this.chat([
      { role: 'user', content: prompt }
    ], { temperature: 0.9, maxTokens: 400 });
  }

  /**
   * Kavram açıklama
   */
  async explainConcept(concept, level = 'orta') {
    const prompt = `
Kavram: ${concept}
Seviye: ${level}

Bu kavramı şu şekilde açıkla:
1. Basit tanım
2. Günlük hayattan örnek
3. Görsel/analoji
4. Neden önemli?
5. İlgili kavramlar

Açıklama: Anlaşılır, ilgi çekici, Türkçe
    `;

    return this.chat([
      { role: 'user', content: prompt }
    ], { temperature: 0.6, maxTokens: 600 });
  }

  /**
   * Mock response for testing without API key
   */
  _mockResponse(message) {
    return {
      success: true,
      message: message,
      usage: { total_tokens: 0 },
      isMock: true,
    };
  }

  /**
   * API sağlık kontrolü
   */
  async healthCheck() {
    if (!OPENAI_CONFIG.apiKey) {
      return {
        healthy: false,
        error: 'API key not configured',
        mockMode: true,
      };
    }

    try {
      const response = await this.chat([
        { role: 'user', content: 'Test' }
      ]);

      return {
        healthy: response.success,
        model: OPENAI_CONFIG.model,
        features: this.features,
      };
    } catch (error) {
      return {
        healthy: false,
        error: error.message,
      };
    }
  }
}

export default new OpenAIService();
