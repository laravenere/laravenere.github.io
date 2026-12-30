import { Component, input } from '@angular/core';
import { Language, Localized, localize as l, SentimentStudy } from './models';
import { ProjectEngineeringComponent } from './project-engineering.component';

@Component({
  selector: 'portfolio-sentiment-detail',
  imports: [ProjectEngineeringComponent],
  templateUrl: './sentiment-detail.component.html',
  styleUrl: './sentiment-detail.component.scss',
})
export class SentimentDetailComponent {
  readonly study = input.required<SentimentStudy>();
  readonly summary = input.required<Localized>();
  readonly language = input.required<Language>();

  protected readonly copy = {
    context: l('Academic Context', 'Contexto académico'),
    overview: l('Overview', 'Resumen'),
    methodology: l('Methodology', 'Metodología'),
    dataset: l('Amazon Reviews Dataset', 'Conjunto de reseñas de Amazon'),
    own: l('Own implementation', 'Implementación propia'),
    keras: l('Keras Neural Network', 'Red neuronal con Keras'),
    kerasSteps: l('Text preprocessing, tokenization, padding, embedding and model training.', 'Preprocesamiento de texto, tokenización, relleno de secuencias, embeddings y entrenamiento del modelo.'),
    reference: l('Reference study', 'Estudio de referencia'),
    distilbert: l('Pretrained transformer and transfer learning.', 'Transformer preentrenado y aprendizaje por transferencia.'),
    compare: l('Comparative Analysis', 'Análisis comparativo'),
    comparisonScope: l(
      'The Keras model was implemented and evaluated for this project. DistilBERT was analyzed through an external study with a separate evaluation protocol, so the comparison is qualitative.',
      'El modelo de Keras se implementó y evaluó en este proyecto. DistilBERT se analizó mediante un estudio externo con otro protocolo de evaluación, por lo que la comparación es cualitativa.',
    ),
    pipeline: l('NLP Pipeline', 'Flujo de procesamiento de lenguaje natural'),
    learning: l('Key Learnings', 'Aprendizajes clave'),
  };

  protected readonly pipeline = [
    {
      title: l('Data Preparation', 'Preparación de datos'),
      detail: l('Amazon reviews and sentiment labels', 'Reseñas de Amazon y etiquetas de sentimiento'),
    },
    {
      title: l('Text Processing', 'Procesamiento de texto'),
      detail: l('Keras tokenization and sequence padding', 'Tokenización en Keras y relleno de secuencias'),
    },
    {
      title: l('Model Training', 'Entrenamiento del modelo'),
      detail: l('Keras neural network with an embedding layer', 'Red neuronal en Keras con una capa de embeddings'),
    },
    {
      title: l('Model Evaluation', 'Evaluación del modelo'),
      detail: l('Keras validation and test-set evaluation', 'Validación en Keras y evaluación en el conjunto de prueba'),
    },
    {
      title: l('Comparative Analysis', 'Análisis comparativo'),
      detail: l('Qualitative comparison with the DistilBERT reference study', 'Comparación cualitativa con el estudio de referencia de DistilBERT'),
    },
  ];

  protected readonly learnings = [
    l('Natural language processing and text representation.', 'Procesamiento del lenguaje natural y representación de texto.'),
    l('Neural network architecture and hyperparameter tuning.', 'Arquitectura de redes neuronales y ajuste de hiperparámetros.'),
    l('Model training, validation and performance evaluation.', 'Entrenamiento, validación y evaluación del rendimiento de modelos.'),
    l('Pretrained transformers and transfer learning.', 'Transformers preentrenados y aprendizaje por transferencia.'),
  ];
}
