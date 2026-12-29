import { Component, input } from '@angular/core';
import { EngineeringOverview, Language, localize as l } from './models';
import { ProjectEngineeringComponent } from './project-engineering.component';

@Component({
  selector: 'portfolio-chatbot-detail',
  imports: [ProjectEngineeringComponent],
  templateUrl: './chatbot-detail.component.html',
  styleUrl: './chatbot-detail.component.scss',
})
export class ChatbotDetailComponent {
  readonly overview = input.required<EngineeringOverview>();
  readonly language = input.required<Language>();

  protected readonly copy = {
    affective: l('Affective Computing', 'Computación afectiva'),
    mood: l(
      'The chatbot adapted its responses to moods expressed by the user, following predefined conversation patterns.',
      'El chatbot adaptaba sus respuestas a los estados de ánimo expresados por el usuario, siguiendo patrones conversacionales definidos.',
    ),
    conversation: l('Illustrative Conversation', 'Conversación ilustrativa'),
    conversationNote: l('Illustrative example of retaining the day across turns to check availability.', 'Ejemplo ilustrativo de cómo se conserva el día entre turnos para consultar la disponibilidad.'),
    user: l('User', 'Usuario'),
    bot: l('Chatbot', 'Chatbot'),
    integration: l('Integration & Testing', 'Integración y pruebas'),
    tests: l(
      'I trained the Rasa model on project examples, connected it to Telegram through a webhook exposed with ngrok, and tested interactions with chatbots built by other students.',
      'Entrené el modelo de Rasa con ejemplos del proyecto, lo conecté con Telegram mediante un webhook expuesto con ngrok y probé interacciones con chatbots desarrollados por otros estudiantes.',
    ),
  };

  protected readonly turns = [
    { speaker: 'user', text: l('Are you free on Thursday?', '¿Tenés disponibilidad el jueves?') },
    { speaker: 'bot', text: l('What time on Thursday?', '¿A qué hora del jueves?') },
    { speaker: 'user', text: l('At 4 p.m.', 'A las 16:00.') },
    { speaker: 'bot', text: l('Thursday at 4 p.m. is available.', 'El jueves a las 16:00 está disponible.') },
  ] as const;
}
