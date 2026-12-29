import { Component, input } from '@angular/core';
import { Language, Localized, localize as l, PortfolioImage } from './models';

@Component({
  selector: 'portfolio-treatment-tracker-detail',
  templateUrl: './treatment-tracker-detail.component.html',
  styleUrl: './treatment-tracker-detail.component.scss',
})
export class TreatmentTrackerDetailComponent {
  readonly language = input.required<Language>();
  readonly screenshots = input<readonly PortfolioImage[]>([]);
  readonly stack = input<readonly (string | Localized)[]>([]);

  protected readonly copy = {
    motivation: l('Project Motivation', 'Motivación del proyecto'),
    motivationText: l(
      'The project grew out of a real need within a family to keep track of dates, medication and daily observations during a long treatment. The tracker brings them together so families can see what is coming up, check what has already happened and share relevant updates.',
      'El proyecto surgió de una necesidad familiar real de llevar un registro de fechas, medicación y observaciones diarias durante un tratamiento prolongado. El tracker los reúne para que las familias puedan consultar qué viene después, revisar lo registrado y compartir novedades relevantes.',
    ),
    features: l('Core Features', 'Funciones principales'),
    roles: l('User Roles', 'Perfiles de usuario'),
    preview: l('Application Preview', 'Vista previa de la aplicación'),
    demoData: l('Screenshots with fictional demonstration data.', 'Capturas con datos ficticios de demostración.'),
    technology: l('Technology Stack', 'Tecnologías utilizadas'),
    privacy: l('Privacy & Data Sharing', 'Privacidad y uso compartido de datos'),
    privacyText: l(
      'Visibility depends on the viewer’s role and what the family has shared. The care team sees the information shared with it for an authorized patient. Guests see only the calendar entries and notes shared with guests. Private records remain in the family workspace.',
      'La visibilidad depende del perfil y de lo que la familia haya compartido. El equipo médico ve la información que se compartió con él para un paciente autorizado. Las personas invitadas solo ven las entradas del calendario y las notas compartidas con su perfil. Los registros privados quedan en el espacio de la familia.',
    ),
  };

  protected readonly features = [
    { title: l('Treatment tracking', 'Seguimiento del tratamiento'), description: l('Review treatment phases and upcoming milestones.', 'Consultar las etapas del tratamiento y los próximos hitos.') },
    { title: l('Calendar', 'Calendario'), description: l('View appointments and planned activities by date.', 'Ver los turnos y las actividades planificadas por fecha.') },
    { title: l('Medication', 'Medicación'), description: l('Keep the medication schedule in one place.', 'Consultar el cronograma de medicación en un solo lugar.') },
    { title: l('Daily log', 'Registro diario'), description: l('Record observations and notes from day to day.', 'Registrar observaciones y notas del día a día.') },
    { title: l('Laboratory results', 'Resultados de laboratorio'), description: l('Review recorded lab results alongside the treatment timeline.', 'Consultar los resultados registrados junto con la cronología del tratamiento.') },
    { title: l('Progress visualization', 'Visualización del progreso'), description: l('See the current phase and how much of the plan has been completed.', 'Ver la etapa actual y qué parte del plan se completó.') },
  ];

  protected readonly roles = [
    {
      title: l('Family / Parent', 'Familia / Persona responsable'),
      scope: l('Family workspace', 'Espacio familiar'),
      description: l('Follow the treatment timeline, calendar, medication, daily notes and lab results in the patient workspace.', 'Consultar la cronología del tratamiento, el calendario, la medicación, las notas diarias y los resultados de laboratorio en el espacio del paciente.'),
    },
    {
      title: l('Doctor / Care Team', 'Profesional / Equipo de salud'),
      scope: l('Authorized patient view', 'Vista del paciente autorizado'),
      description: l('Open an authorized patient workspace and review the information the family has shared with the care team.', 'Abrir el espacio de un paciente autorizado y revisar la información que la familia compartió con el equipo de salud.'),
    },
    {
      title: l('Guest', 'Persona invitada'),
      scope: l('Shared updates', 'Novedades compartidas'),
      description: l('Follow the calendar entries and notes the family has made visible to guests.', 'Consultar las entradas del calendario y las notas que la familia hizo visibles para las personas invitadas.'),
    },
  ];
}
