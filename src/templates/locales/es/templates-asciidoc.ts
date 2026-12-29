/**
 * Spanish Templates - AsciiDoc Format
 *
 * Contains all arc42 section templates in Spanish using AsciiDoc syntax.
 * Based on the official arc42 templates from vendor/arc42-template.
 *
 * @module templates/locales/es/templates-asciidoc
 */

import type { Arc42Section } from '../../../types.js';

/**
 * Get the Spanish AsciiDoc template for a specific section
 */
export function getTemplate(section: Arc42Section): string {
  const templates: Record<Arc42Section, () => string> = {
    '01_introduction_and_goals': getIntroductionAndGoalsTemplate,
    '02_architecture_constraints': getArchitectureConstraintsTemplate,
    '03_context_and_scope': getContextAndScopeTemplate,
    '04_solution_strategy': getSolutionStrategyTemplate,
    '05_building_block_view': getBuildingBlockViewTemplate,
    '06_runtime_view': getRuntimeViewTemplate,
    '07_deployment_view': getDeploymentViewTemplate,
    '08_concepts': getConceptsTemplate,
    '09_architecture_decisions': getArchitectureDecisionsTemplate,
    '10_quality_requirements': getQualityRequirementsTemplate,
    '11_technical_risks': getTechnicalRisksTemplate,
    '12_glossary': getGlossaryTemplate
  };

  return templates[section]();
}

function getIntroductionAndGoalsTemplate(): string {
  return `= 1. Introducción y Metas

== Vista de Requerimientos

*Propósito*: Descripción de los requerimientos relevantes y las directrices que los arquitectos de software y el equipo de desarrollo deben considerar.

=== Requerimientos Clave

// Lista de los 3-5 principales requerimientos funcionales

[options="header",cols="1,3,1"]
|===
|ID |Requerimiento |Prioridad
|REQ-1 |[Descripción breve] |Alta
|REQ-2 |[Descripción breve] |Media
|===

=== Características

// Características esenciales del sistema

* Característica 1: [Descripción]
* Característica 2: [Descripción]

== Metas de Calidad

*Propósito*: Defina las 3-5 principales metas de calidad que son más importantes para las partes interesadas.

// Basado en ISO 25010:2023, priorice cualidades como:
// Rendimiento, Seguridad, Fiabilidad, Mantenibilidad, Usabilidad, etc.

[options="header",cols="1,2,3"]
|===
|Prioridad |Meta de Calidad |Motivación
|1 |[ej., Rendimiento] |[Por qué es crítico]
|2 |[ej., Seguridad] |[Por qué es crítico]
|3 |[ej., Mantenibilidad] |[Por qué es crítico]
|===

== Partes interesadas (Stakeholders)

*Propósito*: Identifique a todas las personas que deben conocer la arquitectura.

Indique qué necesita cada una de ellas de esta documentación. No repita sus requisitos para el sistema.

[options="header",cols="2,2,3"]
|===
|Rol/Nombre |Contacto |Expectativas
|Propietario del Producto |[Nombre/Email] |[p. ej., resumen de requisitos y metas de calidad (sección 1)]
|Equipo de Desarrollo |[Nombre del equipo] |[p. ej., bloques y escenarios de ejecución (secciones 5 y 6)]
|Operaciones |[Equipo/Persona] |[p. ej., vista de despliegue y conceptos de monitorización y logging (secciones 7 y 8)]
|Dirección |[Nombre/Email] |[p. ej., motivos de las decisiones y riesgos (secciones 9 y 11)]
|===

.Información Adicional
Vea link:https://docs.arc42.org/section-1/[Introducción y Metas] en la documentación de arc42.
`;
}

function getArchitectureConstraintsTemplate(): string {
  return `= 2. Restricciones de la Arquitectura

*Propósito*: Documente cualquier requerimiento que restrinja a los arquitectos en la libertad de diseño y decisiones de implementación.

== Restricciones Técnicas

[options="header",cols="1,3"]
|===
|Restricción |Explicación
|[ej., Debe ejecutarse en Linux] |[Por qué existe esta restricción]
|[ej., Java 17 mínimo] |[Requerimiento organizacional]
|===

== Restricciones Organizacionales

[options="header",cols="1,3"]
|===
|Restricción |Explicación
|[ej., Tamaño del equipo: 5 desarrolladores] |[Impacto en la arquitectura]
|[ej., Plazo: 6 meses] |[Restricciones de entrega]
|===

== Convenciones

[options="header",cols="1,3"]
|===
|Convención |Explicación
|[ej., Estilo de código: Google Java Style] |[Enlace a guía de estilo]
|[ej., Documentación: arc42] |[Requerimientos de documentación]
|===

.Información Adicional
Vea link:https://docs.arc42.org/section-2/[Restricciones de la Arquitectura] en la documentación de arc42.
`;
}

function getContextAndScopeTemplate(): string {
  return `= 3. Alcance y Contexto del Sistema

*Propósito*: Delimita el sistema de sus socios de comunicación (sistemas vecinos y usuarios).

== Contexto de Negocio

*Propósito*: Especifique todos los socios de comunicación (usuarios, sistemas IT, ...) con explicaciones de entradas y salidas específicas del dominio.

// Agregue un diagrama de contexto aquí (PlantUML, Mermaid, o imagen)

[plantuml, contexto-negocio, svg]
----
@startuml
!include https://raw.githubusercontent.com/plantuml-stdlib/C4-PlantUML/master/C4_Context.puml

Person(usuario, "Usuario", "Usuario del sistema")
System(sistema, "Su Sistema", "Descripción")
System_Ext(externo, "Sistema Externo", "Descripción")

Rel(usuario, sistema, "Usa")
Rel(sistema, externo, "Llama")
@enduml
----

[options="header",cols="1,2,2"]
|===
|Socio |Entrada |Salida
|[Nombre de Usuario/Sistema] |[Lo que envían] |[Lo que reciben]
|===

== Contexto Técnico

*Propósito*: Especifique los canales técnicos y protocolos entre el sistema y su contexto.

// Infraestructura técnica con protocolos

[options="header",cols="1,1,2"]
|===
|Socio |Canal |Protocolo
|[Nombre del sistema] |[ej., API REST] |[ej., HTTPS, JSON]
|[Nombre del sistema] |[ej., Cola de Mensajes] |[ej., AMQP]
|===

.Información Adicional
Vea link:https://docs.arc42.org/section-3/[Alcance y Contexto del Sistema] en la documentación de arc42.
`;
}

function getSolutionStrategyTemplate(): string {
  return `= 4. Estrategia de solución

*Propósito*: Resumen de las decisiones fundamentales y estrategias de solución que dan forma a la arquitectura del sistema.

== Decisiones Tecnológicas

[options="header",cols="1,2,2"]
|===
|Decisión |Elección |Justificación
|Lenguaje de Programación |[ej., TypeScript] |[Por qué esta elección]
|Framework |[ej., NestJS] |[Por qué esta elección]
|Base de Datos |[ej., PostgreSQL] |[Por qué esta elección]
|===

== Descomposición de Alto Nivel

Describa la estructura de alto nivel:

* [ej., Arquitectura en capas]
* [ej., Microservicios]
* [ej., Orientada a eventos]

== Estrategias para Alcanzar Metas de Calidad

[options="header",cols="1,2"]
|===
|Meta de Calidad |Estrategia de Logro
|[Rendimiento] |[ej., Cache, procesamiento asíncrono]
|[Seguridad] |[ej., OAuth2, cifrado en reposo]
|[Mantenibilidad] |[ej., Arquitectura limpia, pruebas exhaustivas]
|===

.Información Adicional
Vea link:https://docs.arc42.org/section-4/[Estrategia de solución] en la documentación de arc42.
`;
}

function getBuildingBlockViewTemplate(): string {
  return `= 5. Vista de Bloques

*Propósito*: Descomposición estática del sistema en bloques de construcción con sus dependencias.

== Nivel 1: Sistema General

*Propósito*: La descripción de caja blanca muestra la estructura interna del sistema general.

=== Descripción de Caja Blanca

// Agregue un diagrama de componentes aquí

[plantuml, bloques-n1, svg]
----
@startuml
!include https://raw.githubusercontent.com/plantuml-stdlib/C4-PlantUML/master/C4_Container.puml

Container(web, "Aplicación Web", "React", "Interfaz de usuario")
Container(api, "Servidor API", "Node.js", "Lógica de negocio")
ContainerDb(db, "Base de Datos", "PostgreSQL", "Almacenamiento de datos")

Rel(web, api, "Llama", "REST/JSON")
Rel(api, db, "Lee/Escribe", "SQL")
@enduml
----

=== Bloques de Construcción Contenidos

[options="header",cols="1,3"]
|===
|Bloque de Construcción |Descripción
|[Componente A] |[Responsabilidad y propósito]
|[Componente B] |[Responsabilidad y propósito]
|===

== Nivel 2: [Nombre del Subsistema]

*Propósito*: Descomponga los componentes principales en bloques de construcción más pequeños.

=== Caja Blanca [Componente A]

// Describa la estructura interna del Componente A

[options="header",cols="1,3"]
|===
|Bloque de Construcción |Descripción
|[Sub-componente A.1] |[Responsabilidad]
|[Sub-componente A.2] |[Responsabilidad]
|===

.Información Adicional
Vea link:https://docs.arc42.org/section-5/[Vista de Bloques] en la documentación de arc42.
`;
}

function getRuntimeViewTemplate(): string {
  return `= 6. Vista de Ejecución

*Propósito*: Documente el comportamiento y la interacción de los bloques de construcción durante la ejecución.

== Escenario 1: [ej., Inicio de Sesión de Usuario]

// Describa el comportamiento en tiempo de ejecución para un escenario clave

[plantuml, ejecucion-login, svg]
----
@startuml
actor Usuario
participant "App Web" as Web
participant "Servidor API" as API
participant "Servicio Auth" as Auth
database "BD Usuario" as DB

Usuario -> Web: Ingresa credenciales
Web -> API: POST /auth/login
API -> Auth: Validar credenciales
Auth -> DB: Consultar usuario
DB --> Auth: Datos del usuario
Auth --> API: Token JWT
API --> Web: Éxito + token
Web --> Usuario: Panel de control
@enduml
----

=== Descripción

. El usuario ingresa las credenciales en la aplicación web
. La app web envía la solicitud de inicio de sesión al servidor API
. La API valida las credenciales contra el servicio de autenticación
. En caso de éxito, se devuelve el token JWT

== Escenario 2: [ej., Procesamiento de Datos]

// Documente otro escenario de ejecución importante

=== Descripción

_[Describa los pasos e interacciones]_

.Información Adicional
Vea link:https://docs.arc42.org/section-6/[Vista de Ejecución] en la documentación de arc42.
`;
}

function getDeploymentViewTemplate(): string {
  return `= 7. Vista de Despliegue

*Propósito*: Infraestructura técnica con ambientes, computadoras, procesadores, topologías.

== Nivel de Infraestructura 1

*Propósito*: Visión general de la infraestructura de despliegue.

[plantuml, despliegue-n1, svg]
----
@startuml
!include https://raw.githubusercontent.com/plantuml-stdlib/C4-PlantUML/master/C4_Deployment.puml

Deployment_Node(nube, "Proveedor Cloud", "AWS/Azure/GCP") {
    Deployment_Node(capa_web, "Capa Web") {
        Container(web, "Servidor Web", "nginx", "Archivos estáticos + proxy inverso")
    }
    Deployment_Node(capa_app, "Capa de Aplicación") {
        Container(api, "Servidor API", "Node.js", "Lógica de negocio")
    }
    Deployment_Node(capa_datos, "Capa de Datos") {
        ContainerDb(db, "Base de Datos", "PostgreSQL", "Almacenamiento principal")
    }
}
@enduml
----

=== Motivación

_[Por qué se eligió esta arquitectura de despliegue]_

=== Características de Calidad y Rendimiento

_[Cómo este despliegue soporta las metas de calidad]_

=== Mapeo de los Bloques de Construcción a Infraestructura

_[Qué bloque de construcción se ejecuta en qué elemento de la infraestructura]_

== Nivel de Infraestructura 2

*Propósito*: Vista detallada de nodos de despliegue específicos.

=== [Nombre del Nodo]

[options="header",cols="1,3"]
|===
|Aspecto |Descripción
|Hardware |[ej., 4 vCPU, 16GB RAM]
|Software |[ej., Ubuntu 22.04, Docker 24.x]
|Red |[ej., VPC, grupos de seguridad]
|===

.Información Adicional
Vea link:https://docs.arc42.org/section-7/[Vista de Despliegue] en la documentación de arc42.
`;
}

function getConceptsTemplate(): string {
  return `= 8. Conceptos Transversales (Cross-cutting)

*Propósito*: Regulaciones generales e ideas de solución relevantes en múltiples bloques de construcción.

== Modelo de Dominio

// Conceptos principales del dominio y sus relaciones

[plantuml, modelo-dominio, svg]
----
@startuml
class Usuario {
  +id: UUID
  +email: String
  +nombre: String
}
class Pedido {
  +id: UUID
  +estado: EstadoPedido
  +creadoEn: DateTime
}
Usuario "1" -- "*" Pedido : realiza
@enduml
----

== Concepto de Seguridad

=== Autenticación

_[Describa el enfoque de autenticación: JWT, OAuth2, etc.]_

=== Autorización

_[Describa el enfoque de autorización: RBAC, ABAC, etc.]_

== Manejo de Errores

_[Describa cómo se manejan los errores en el sistema]_

* [ej., Manejador de errores global]
* [ej., Respuestas de error estructuradas]
* [ej., Estrategia de registro de errores]

== Registro y Monitoreo

[options="header",cols="1,2"]
|===
|Aspecto |Enfoque
|Registro |[ej., Logs JSON estructurados, stack ELK]
|Métricas |[ej., Prometheus, Grafana]
|Trazabilidad |[ej., OpenTelemetry, Jaeger]
|===

== Estrategia de Pruebas

[options="header",cols="1,2,1"]
|===
|Tipo |Alcance |Cobertura Objetivo
|Pruebas Unitarias |Funciones/clases individuales |80%
|Pruebas de Integración |Interacciones de componentes |Rutas clave
|Pruebas E2E |Flujos completos de usuario |Flujos críticos
|===

.Información Adicional
Vea link:https://docs.arc42.org/section-8/[Conceptos Transversales (Cross-cutting)] en la documentación de arc42.
`;
}

function getArchitectureDecisionsTemplate(): string {
  return `= 9. Decisiones de Diseño

*Propósito*: Documente las decisiones arquitectónicas importantes, costosas, a gran escala o riesgosas.

== ADR-001: [Título de la Decisión]

=== Estado

_[Propuesta | Aceptada | Obsoleta | Reemplazada]_

=== Contexto

_[Describa el problema que motiva esta decisión]_

=== Decisión

_[Describa la decisión que se tomó]_

=== Consecuencias

*Positivas:*

* [Beneficio 1]
* [Beneficio 2]

*Negativas:*

* [Desventaja 1]
* [Desventaja 2]

=== Alternativas Consideradas

[options="header",cols="1,2,2"]
|===
|Alternativa |Pros |Contras
|[Opción A] |[Beneficios] |[Desventajas]
|[Opción B] |[Beneficios] |[Desventajas]
|===

'''

== ADR-002: [Título de la Decisión]

// Use la misma plantilla para decisiones adicionales

.Información Adicional
Vea link:https://docs.arc42.org/section-9/[Decisiones de Diseño] en la documentación de arc42.
`;
}

function getQualityRequirementsTemplate(): string {
  return `= 10. Requerimientos de Calidad

*Propósito*: Requerimientos de calidad concretos con escenarios para evaluación.

== Árbol de Calidad

// Representación visual de las metas de calidad y sus refinamientos

[plantuml, arbol-calidad, svg]
----
@startmindmap
* Calidad
** Rendimiento
*** Tiempo de Respuesta
*** Capacidad
** Seguridad
*** Autenticación
*** Autorización
** Mantenibilidad
*** Modularidad
*** Testeabilidad
@endmindmap
----

== Escenarios de calidad

=== Escenarios de Rendimiento

[options="header",cols="1,2,1,1"]
|===
|ID |Escenario |Respuesta Esperada |Prioridad
|REND-1 |Usuario solicita panel bajo carga normal |< 200ms |Alta
|REND-2 |Sistema maneja 1000 usuarios concurrentes |Sin degradación |Media
|===

=== Escenarios de Seguridad

[options="header",cols="1,2,1,1"]
|===
|ID |Escenario |Comportamiento Esperado |Prioridad
|SEG-1 |Intento de inicio de sesión inválido |Bloqueo de cuenta después de 5 intentos |Alta
|SEG-2 |Acceso no autorizado a API |Respuesta 401, registrado en auditoría |Alta
|===

=== Escenarios de Mantenibilidad

[options="header",cols="1,2,1,1"]
|===
|ID |Escenario |Esfuerzo Esperado |Prioridad
|MANT-1 |Agregar nuevo tipo de entidad |< 2 días de desarrollo |Media
|MANT-2 |Actualizar versión de dependencia |< 4 horas incluyendo pruebas |Media
|===

.Información Adicional
Vea link:https://docs.arc42.org/section-10/[Requerimientos de Calidad] en la documentación de arc42.
`;
}

function getTechnicalRisksTemplate(): string {
  return `= 11. Riesgos y deuda técnica

*Propósito*: Identifique y rastree los riesgos técnicos conocidos y la deuda técnica acumulada.

== Riesgos Técnicos

[options="header",cols="1,2,1,2"]
|===
|Riesgo |Descripción |Probabilidad |Mitigación
|[ej., Falla de API de terceros] |[Servicio externo del que dependemos] |Media |[Circuit breaker, fallback]
|[ej., Pérdida de datos] |[Corrupción de base de datos] |Baja |[Respaldos, replicación]
|===

== Deuda Técnica

[options="header",cols="1,2,1,1"]
|===
|Elemento |Descripción |Impacto |Prioridad
|[ej., Autenticación heredada] |[Sistema de auth antiguo necesita reemplazo] |Alto |Media
|[ej., Pruebas faltantes] |[Cobertura por debajo del objetivo en módulo X] |Medio |Baja
|===

== Monitoreo de Riesgos

_[Describa cómo se monitorean y revisan los riesgos]_

* [ej., Reuniones semanales de revisión de riesgos]
* [ej., Alertas de monitoreo automatizado]

.Información Adicional
Vea link:https://docs.arc42.org/section-11/[Riesgos y deuda técnica] en la documentación de arc42.
`;
}

function getGlossaryTemplate(): string {
  return `= 12. Glosario

*Propósito*: Defina los términos importantes del dominio y técnicos utilizados en la documentación de arquitectura.

== Términos de Dominio

[options="header",cols="1,3"]
|===
|Término |Definición
|[Término de Dominio 1] |[Definición clara y concisa]
|[Término de Dominio 2] |[Definición clara y concisa]
|===

== Términos Técnicos

[options="header",cols="1,3"]
|===
|Término |Definición
|[Término Técnico 1] |[Definición clara y concisa]
|[Término Técnico 2] |[Definición clara y concisa]
|===

== Abreviaturas

[options="header",cols="1,3"]
|===
|Abreviatura |Significado
|API |Interfaz de Programación de Aplicaciones
|JWT |JSON Web Token
|REST |Transferencia de Estado Representacional
|===

.Información Adicional
Vea link:https://docs.arc42.org/section-12/[Glosario] en la documentación de arc42.
`;
}

/**
 * Get the Spanish workflow guide in AsciiDoc format
 */
export function getWorkflowGuide(): string {
  return `= Guía de Flujo de Trabajo para Documentación de Arquitectura arc42

== Visión General

Esta guía le ayuda a documentar su arquitectura de software utilizando la plantilla arc42. La plantilla arc42 es una plantilla práctica y probada para la documentación de arquitecturas de software y sistemas.

== Idiomas Disponibles

Este servidor MCP de arc42 soporta múltiples idiomas para la documentación:

[options="header",cols="1,2,2"]
|===
|Código |Idioma |Nombre Nativo
|EN |Inglés |English
|DE |Alemán |Deutsch
|CZ |Checo |Čeština
|ES |Español |Español
|FR |Francés |Français
|IT |Italiano |Italiano
|NL |Holandés |Nederlands
|PT |Portugués |Português
|RU |Ruso |Русский
|UKR |Ucraniano |Українська
|ZH |Chino |中文
|VI |Vietnamita |Tiếng Việt
|===

== Comenzando

=== Paso 1: Inicializar su Espacio de Trabajo

Use la herramienta \`arc42-init\` para crear su espacio de trabajo de documentación:

[source]
----
arc42-init(projectName: "Mi Proyecto", language: "ES")
----

Puede especificar un idioma diferente usando el código de idioma ISO.

=== Paso 2: Verificar Estado

Use \`arc42-status\` para ver el estado actual de su documentación:

[source]
----
arc42-status()
----

=== Paso 3: Generar Plantillas de Secciones

Use \`generate-template\` para obtener plantillas detalladas para cada sección:

[source]
----
generate-template(section: "01_introduction_and_goals", language: "ES")
----

== Las 12 Secciones de arc42

. *Introducción y Metas* - ¡Comience aquí! Defina qué está construyendo y por qué.
. *Restricciones de la Arquitectura* - ¿Qué NO tiene permitido hacer?
. *Alcance y Contexto del Sistema* - ¿Qué está dentro y qué está fuera?
. *Estrategia de solución* - Enfoque de alto nivel para resolver el problema.
. *Vista de Bloques* - Estructura estática de su sistema.
. *Vista de Ejecución* - Comportamiento dinámico y escenarios.
. *Vista de Despliegue* - ¿Cómo se despliega y opera?
. *Conceptos Transversales (Cross-cutting)* - Patrones usados en todo el sistema.
. *Decisiones de Diseño* - Decisiones importantes y su justificación.
. *Requerimientos de Calidad* - Escenarios de calidad concretos.
. *Riesgos y deuda técnica* - ¿Qué podría salir mal?
. *Glosario* - Defina sus términos.

== Mejores Prácticas

. *Comience con la Sección 1* - Entender las metas es fundamental
. *Manténgalo conciso* - arc42 es pragmático, no burocrático
. *Use diagramas* - Una imagen vale más que mil palabras
. *Documente las decisiones* - Su yo futuro le agradecerá a su yo presente
. *Itere* - La documentación de arquitectura nunca está "terminada"

== Herramientas Disponibles

* \`arc42-init\` - Inicializar espacio de trabajo de documentación
* \`arc42-status\` - Verificar estado de la documentación
* \`generate-template\` - Generar plantillas de secciones
* \`update-section\` - Actualizar contenido de secciones
* \`edit-section\` - Modificar partes de una sección
* \`add-decision\` - Añadir una decisión de arquitectura (ADR)
* \`get-section\` - Leer contenido de secciones
* \`arc42-check\` - Encontrar lagunas y contradicciones
* \`arc42-workflow-guide\` - Mostrar esta guía

== Recursos

* link:https://arc42.org/[Sitio Web de arc42]
* link:https://docs.arc42.org/[Documentación de arc42]
* link:https://arc42.org/examples[Ejemplos de arc42]
`;
}

/**
 * Get the Spanish README content in AsciiDoc format
 */
export function getReadmeContent(projectName?: string): string {
  const name = projectName || 'Proyecto';
  return `= ${name} - Documentación de Arquitectura

Este directorio contiene la documentación de arquitectura para ${name}, siguiendo la plantilla arc42.

== Estructura

* \`sections/\` - Archivos AsciiDoc de secciones individuales (12 secciones)
* \`images/\` - Diagramas e imágenes
* \`arc42-documentation.adoc\` - Documentación principal combinada
* \`config.yaml\` - Configuración

== Las 12 Secciones de arc42

. *Introducción y Metas* - Requerimientos, metas de calidad, partes interesadas
. *Restricciones de la Arquitectura* - Restricciones técnicas y organizacionales
. *Alcance y Contexto del Sistema* - Contexto de negocio y técnico
. *Estrategia de solución* - Decisiones y estrategias fundamentales
. *Vista de Bloques* - Descomposición estática
. *Vista de Ejecución* - Comportamiento dinámico
. *Vista de Despliegue* - Infraestructura y despliegue
. *Conceptos Transversales (Cross-cutting)* - Regulaciones y enfoques generales
. *Decisiones de Diseño* - Decisiones importantes (ADRs)
. *Requerimientos de Calidad* - Árbol de calidad y escenarios
. *Riesgos y deuda técnica* - Problemas y riesgos conocidos
. *Glosario* - Términos importantes

== Comenzando

. Comience con la Sección 1: Introducción y Metas
. Trabaje las secciones de forma iterativa
. Use diagramas para ilustrar conceptos
. Manténgase enfocado en las decisiones, no en detalles de implementación

== Generando Documentación

Use las herramientas MCP para:

* Verificar estado: \`arc42-status\`
* Generar plantillas: \`generate-template\`
* Escribir y editar secciones: \`update-section\`, \`edit-section\`
* Registrar decisiones: \`add-decision\`
* Encontrar lagunas: \`arc42-check\`

== Recursos

* link:https://arc42.org/[Sitio Web de arc42]
* link:https://docs.arc42.org/[Documentación de arc42]
* link:https://arc42.org/examples[Ejemplos de arc42]
`;
}
