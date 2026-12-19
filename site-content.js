/*
 * Contenido aprobado para difusión pública.
 * No sincronizar automáticamente desde la biblioteca interna.
 */
window.GEMARIS_PUBLIC_CONTENT = {
  version: '0.1.0-alpha.2',
  lastUpdated: 'Actualizado: 19 de diciembre de 2026',
  nameMeaning: {
    expansion: 'Gestión Empresarial Modular para la Administración de Recursos, Información y Servicios',
    description: 'Esta expansión es una propuesta para explicar el nombre y resumir la visión de una plataforma que conecta áreas y procesos de una organización. Las capacidades descritas no implican que todas estén implementadas.',
    words: [
      { letter: 'G', word: 'Gestión', description: 'Coordinar procesos desde la planificación hasta el control.', image: 'images/gemaris-piece-g.png', position: [85, 11, 130, 81], spread: [-6, -42] },
      { letter: 'E', word: 'Empresarial', description: 'Conectar áreas y responsabilidades de la organización.', image: 'images/gemaris-piece-e.png', position: [30, 53, 89, 95], spread: [-55, -22] },
      { letter: 'M', word: 'Modular', description: 'Crecer por módulos, de forma progresiva.', image: 'images/gemaris-piece-m.png', position: [180, 53, 90, 95], spread: [55, -22] },
      { letter: 'A', word: 'Administración', description: 'Apoyar la coordinación y el seguimiento.', image: 'images/gemaris-piece-a.png', position: [98, 199, 104, 78], spread: [0, 62] },
      { letter: 'R', word: 'Recursos', description: 'Considerar los recursos de cada área y proceso.', image: 'images/gemaris-piece-r.png', position: [191, 134, 79, 109], spread: [58, 12] },
      { letter: 'I', word: 'Información', description: 'Registrar y consultar información responsablemente.', image: 'images/gemaris-piece-i.png', position: [30, 134, 79, 109], spread: [-58, 12] },
      { letter: 'S', word: 'Servicios', description: 'Transformar necesidades en funciones concretas.', image: 'images/gemaris-piece-s.png', position: [90, 88, 120, 124], spread: [0, 0] }
    ]
  },
  structureNotice: 'Esta estructura organizativa es una referencia para la empresa objetivo; no reproduce su organigrama vigente. El árbol lateral representa la navegación del sistema y estas fichas muestran las capacidades por área: integradas, en trabajo local o pendientes de validación. Todos los módulos dependen de Dirección General. Los nombres y agrupaciones podrán ajustarse al validar la estructura.',
  moduleDisclaimer: 'El árbol reúne capacidades ya implementadas y trabajo aún en desarrollo. Las notas distinguen cambios integrados, trabajo local pendiente de sincronización y validaciones abiertas; el estado no garantiza disponibilidad general. Se mantienen los permisos por servicio y la independencia de Auditoría.',
  updateGuidance: 'Estas notas distinguen avances integrados, trabajo local pendiente de sincronización y validaciones aún abiertas. No anuncian una distribución ni garantizan disponibilidad general.',
  gallery: [
    {
      image: 'images/gallery-shell.jpg',
      alt: 'Interfaz principal de GEMARIS con árbol lateral de navegación y espacio de trabajo.',
      title: 'Árbol lateral y espacio de trabajo',
      status: 'Interfaz actual',
      description: 'El árbol lateral organiza los accesos por módulos y áreas; el espacio principal muestra la vista de trabajo seleccionada.'
    },
    {
      image: 'images/gallery-bank-calendar.jpg',
      alt: 'Calendario de operaciones bancarias con sus controles y panel de detalle.',
      title: 'Operaciones bancarias',
      status: 'Contabilidad',
      description: 'Calendario de movimientos, filtros por fuente y panel de detalle de la instancia de prueba.'
    },
    {
      image: 'images/gallery-voucher-trace.jpg',
      alt: 'Diagrama de trazabilidad entre comprobantes y operaciones bancarias.',
      title: 'Trazabilidad de comprobantes',
      status: 'Contabilidad',
      description: 'Vista del recorrido entre comprobantes y operaciones, con tarjetas de detalle y conexiones entre partidas.'
    },
    {
      image: 'images/gallery-email.jpg',
      alt: 'Ventana de correo electrónico con carpetas, lista de mensajes y área de lectura.',
      title: 'Correo institucional',
      status: 'Correo',
      description: 'Acceso al correo desde GEMARIS, organización de carpetas y consulta de mensajes de la instancia de prueba.'
    },
    {
      image: 'images/gallery-chat.jpg',
      alt: 'Ventana de chat con lista de contactos y conversación.',
      title: 'Chat entre usuarios',
      status: 'Mensajería',
      description: 'La vista reorganizada del chat reúne contactos, conversaciones y el área para redactar mensajes.'
    },
    {
      image: 'images/gallery-company-settings.jpg',
      alt: 'Configuración de datos institucionales con identidad, dirección y estructura de demostración.',
      title: 'Configuración institucional',
      status: 'Configuración',
      description: 'Formulario de identificación de la empresa, contactos institucionales y centros de costo de sucursales.'
    },
    {
      image: 'images/gallery-profile.jpg',
      alt: 'Configuración del perfil, accesos, seguridad y preferencias de sesión.',
      title: 'Perfil y preferencias',
      status: 'Perfil y seguridad',
      description: 'Preferencias de sesión, accesos y opciones del perfil en la interfaz actual.'
    },
    {
      image: 'images/gallery-voucher-template-edit.jpg',
      alt: 'Edición de una plantilla contable con asignaciones de muestra.',
      title: 'Configuración de plantillas',
      status: 'Contabilidad',
      description: 'Formulario para ajustar fuente, moneda, sucursal y asignaciones contables al generar comprobantes.'
    },
    {
      image: 'images/gallery-voucher-templates.jpg',
      alt: 'Listado de plantillas de comprobantes con nombres de ejemplo.',
      title: 'Listado de plantillas',
      status: 'Contabilidad',
      description: 'Vista para consultar las plantillas de comprobantes disponibles y su estado de configuración.'
    },
    {
      image: 'images/gallery-voucher-generation.jpg',
      alt: 'Generación de comprobantes con selección de plantilla y tabla de operaciones.',
      title: 'Generación de comprobantes',
      status: 'Contabilidad',
      description: 'Selección de moneda y plantilla, revisión de filas del comprobante y preparación de la descarga.'
    },
    {
      image: 'images/gallery-bank-discrepancies.jpg',
      alt: 'Vista de cuadres bancarios con totales y detalles de demostración.',
      title: 'Cuadres y descuadres',
      status: 'Operaciones bancarias',
      description: 'Filtros y tarjetas para revisar diferencias entre operaciones bancarias y resultados de conciliación.'
    },
    {
      image: 'images/gallery-missing-statements.jpg',
      alt: 'Vista de estados de cuenta faltantes con resumen de demostración.',
      title: 'Estados de cuenta faltantes',
      status: 'Operaciones bancarias',
      description: 'Panel de seguimiento de estados por moneda y fecha de emisión, organizado en árboles por período.'
    },
    {
      image: 'images/gallery-bank-pending-transfermovil.jpg',
      alt: 'Pendientes bancarios de Transfermóvil organizados en tarjetas de estado.',
      title: 'Pendientes de Transfermóvil',
      status: 'Operaciones bancarias',
      description: 'Consulta de operaciones pendientes y estados de conciliación agrupados en tarjetas.'
    },
    {
      image: 'images/gallery-bank-pending-fincimex.jpg',
      alt: 'Pendientes bancarios de FINCIMEX organizados en tarjetas de estado.',
      title: 'Pendientes de otras fuentes',
      status: 'Operaciones bancarias',
      description: 'Vista de revisión de pendientes bancarios, comparaciones entre fuentes y filtros por estado.'
    },
    {
      image: 'images/gallery-account-catalog.jpg',
      alt: 'Nomenclador de cuentas con resumen y árbol de demostración.',
      title: 'Nomenclador contable',
      status: 'Contabilidad',
      description: 'Catálogo jerárquico de cuentas contables con niveles, códigos y referencias a ZunAcc.'
    },
    {
      image: 'images/gallery-cost-centers.jpg',
      alt: 'Estructura de centros de costo con árbol de demostración.',
      title: 'Centros de costo',
      status: 'Contabilidad',
      description: 'Organización de sucursales, tiendas y departamentos, con referencias a las fuentes bancarias.'
    },
    {
      image: 'images/gallery-accounting-dashboard.jpg',
      alt: 'Resumen contable con indicadores, cuentas y gráficos.',
      title: 'Resumen contable',
      status: 'Contabilidad',
      description: 'Vista de resumen para cuentas, estructura económica y activos fijos.'
    },
    {
      image: 'images/gallery-sales-dashboard.jpg',
      alt: 'Resumen de ingresos con ventas, gráficos por moneda y tiendas.',
      title: 'Ingresos y conciliaciones',
      status: 'Ingresos',
      description: 'Área de consulta de ingresos y conciliaciones con filtros por período y moneda.'
    },
    {
      image: 'images/gallery-notifications.jpg',
      alt: 'Panel de notificaciones junto al calendario de operaciones.',
      title: 'Avisos y seguimiento',
      status: 'Notificaciones',
      description: 'Vista de notificaciones y avisos documentales junto al calendario de operaciones.'
    }
  ],
  direction: {
    name: 'Dirección General',
    kind: 'Nivel central de dirección · no es un módulo',
    status: 'conceptual',
    stateLabel: 'Conceptual · sin iniciar',
    description: 'Todos los módulos dependen de este nivel. Dirección General visualiza y controla de forma consolidada los procesos de la organización; sus servicios de dirección se expresan a través de los módulos, sin constituir un módulo independiente. Los servicios e indicadores están pendientes de definición.',
    note: 'La supervisión de conjunto se diseña con información y permisos adecuados para cada responsabilidad.'
  },
  transversalFunctions: [
    {
      name: 'Auditoría',
      kind: 'Función transversal e independiente',
      status: 'conceptual',
      stateLabel: 'Conceptual · sin iniciar',
      description: 'La revisión puede abarcar los procesos de todos los módulos, manteniendo independencia, trazabilidad y acceso limitado a evidencias e informes.'
    },
    {
      name: 'Control Interno',
      kind: 'Función transversal · regulación y control',
      status: 'conceptual',
      stateLabel: 'Conceptual · sin iniciar',
      description: 'Reúne la regulación y el control que se integrarán en los procesos de cada módulo. Sus responsabilidades, evidencias y servicios están pendientes de definición.'
    }
  ],
  organization: {
    name: 'Estructura organizativa objetivo',
    description: 'Los módulos y departamentos que aparecen a continuación dependen de Dirección General. Cada ficha resume las capacidades implementadas, el trabajo local y los pendientes conocidos, sin presentar como terminadas las funciones aún en validación.',
    groups: [
      {
        id: 'governance',
        title: 'Gobierno y coordinación',
        description: 'Espacios de gobierno contemplados en la visión; su representación en GEMARIS está por definir.'
      },
      {
        id: 'modules',
        title: 'Módulos por área organizativa',
        description: 'Cada módulo agrupa áreas relacionadas y detalla sus funciones implementadas, su avance y los pendientes de integración o validación.'
      },
      {
        id: 'direct-departments',
        title: 'Departamentos de dependencia directa',
        description: 'Áreas consideradas en la estructura objetivo, separadas de las subdirecciones para facilitar la lectura.'
      }
    ],
    children: [
      {
        group: 'governance',
        name: 'Consejo de Dirección',
        kind: 'Espacio de gobierno objetivo',
        status: 'conceptual',
        stateLabel: 'Conceptual · sin iniciar',
        summary: 'La visión lo contempla como ámbito de coordinación. Su representación y relación con los servicios de Dirección General están pendientes de decisión.'
      },
      {
        group: 'modules',
        name: 'Subdirección Económica',
        kind: 'Módulo organizativo objetivo',
        status: 'development',
        stateLabel: 'En desarrollo',
        summary: 'El trabajo funcional se concentra en Contabilidad y Finanzas, con operaciones bancarias, conciliación, comprobantes, catálogos y consultas financieras. Planificación cuenta con una estructura inicial; otras áreas siguen conceptuales.',
        treeItems: [
          {
            name: 'Operaciones bancarias',
            status: 'development',
            stateLabel: 'En desarrollo',
            summary: 'Importación y revisión de estados, calendario de movimientos, filtros por fuente, seguimiento de pendientes y revisión de diferencias.',
            details: [
              'La interfaz muestra calendario, estados faltantes, operaciones pendientes de Transfermóvil y FINCIMEX, cuadres/descuadres, detalles y avisos de seguimiento.',
              'Los lectores de estados bancarios y varias mejoras de revisión están integrados. Los controles de comisiones por banco y moneda, algunas validaciones de importes y mejoras al ciclo de importación permanecen en trabajo local, pendientes de sincronización y validación visual.',
              'Los cuadres disponibles son parciales: no equivalen a una conciliación general entre todas las fuentes.'
            ]
          },
          {
            name: 'Comprobantes e informes financieros',
            status: 'development',
            stateLabel: 'En desarrollo',
            summary: 'Incluye configuración de plantillas, preparación y generación de comprobantes, consulta de ingresos y trazabilidad con las operaciones bancarias.',
            details: [
              'La instancia de prueba muestra listado y edición de plantillas, selección de moneda y plantilla, revisión de filas antes de descargar y recorrido entre comprobantes y operaciones.',
              'Los informes financieros se separan por servicio y respetan permisos propios. Los resúmenes de cuentas, estructura económica, activos e ingresos son vistas de consulta; no representan resultados plenamente conciliados.',
              'La importación del PLAN, su comparación con el REAL y un informe contable por cuentas con REAL conciliado siguen pendientes.'
            ]
          },
          {
            name: 'Catálogos y centros de costo',
            status: 'development',
            stateLabel: 'En desarrollo',
            summary: 'Estructuras jerárquicas de cuentas y centros de costo presentadas en la interfaz actual.',
            details: [
              'El nomenclador de cuentas muestra niveles, códigos y referencias a ZunAcc.',
              'Los centros de costo organizan sucursales, tiendas y departamentos, con referencias a fuentes bancarias.'
            ]
          },
          {
            name: 'Planificación',
            status: 'development',
            stateLabel: 'En desarrollo',
            summary: 'Dispone de una estructura jerárquica inicial de cuentas locales enlazadas con cuentas activas de ZunAcc.',
            details: [
              'La estructura no muestra saldos ni importes de un plan; la importación del PLAN y el resto de las funciones siguen pendientes.'
            ]
          },
          {
            name: 'Costos',
            status: 'conceptual',
            stateLabel: 'Conceptual · sin iniciar'
          },
          {
            name: 'Cobros y Pagos',
            status: 'conceptual',
            stateLabel: 'Conceptual · sin iniciar'
          }
        ]
      },
      {
        group: 'modules',
        name: 'Subdirección de Recursos Humanos',
        kind: 'Módulo organizativo objetivo',
        status: 'paused',
        stateLabel: 'En pausa',
        summary: 'El módulo de software de RRHH comenzó y su desarrollo está detenido por el momento. Se conocen dos servicios, pero no representan el alcance completo del área.',
        treeItems: [
          {
            name: 'Capital Humano',
            status: 'paused',
            stateLabel: 'En pausa',
            summary: 'Se identificaron consulta de plantilla y ficha con información e historial laboral y contable disponible.',
            details: [
              'El acceso individual a la ficha y la consulta de todos los trabajadores por personal autorizado deben validarse y protegerse antes de considerar estos servicios disponibles para sus perfiles previstos.'
            ]
          },
          { name: 'Capacitación', status: 'conceptual', stateLabel: 'Conceptual · sin iniciar' },
          { name: 'Cuadros', status: 'conceptual', stateLabel: 'Conceptual · sin iniciar' },
          { name: 'Seguridad y Salud del Trabajo', status: 'conceptual', stateLabel: 'Conceptual · sin iniciar' }
        ]
      },
      {
        group: 'modules',
        name: 'Subdirección Técnica o de Operaciones',
        kind: 'Módulo organizativo objetivo',
        status: 'conceptual',
        stateLabel: 'Conceptual · sin iniciar',
        summary: 'La estructura contempla áreas técnicas y operativas; sus procesos todavía no se han inventariado.',
        treeItems: [
          { name: 'Producción / Servicios', status: 'conceptual', stateLabel: 'Conceptual · sin iniciar' },
          { name: 'Talleres', status: 'conceptual', stateLabel: 'Conceptual · sin iniciar' },
          { name: 'Mantenimiento', status: 'conceptual', stateLabel: 'Conceptual · sin iniciar' },
          { name: 'Control de Calidad', status: 'conceptual', stateLabel: 'Conceptual · sin iniciar' }
        ]
      },
      {
        group: 'modules',
        name: 'Subdirección Comercial',
        kind: 'Módulo organizativo objetivo',
        status: 'paused',
        stateLabel: 'En pausa',
        summary: 'El módulo de software Comercial sigue en pausa. Existe una vista de ingresos y conciliaciones, pero no cubre los procesos comerciales completos planteados.',
        treeItems: [
          {
            name: 'Ingresos y conciliaciones',
            status: 'paused',
            stateLabel: 'En pausa',
            summary: 'Vista de consulta de ingresos y conciliaciones con filtros por período y moneda; no equivale a un flujo completo de ventas.'
          },
          { name: 'Compras y Abastecimiento', status: 'conceptual', stateLabel: 'Conceptual · sin iniciar' },
          { name: 'Ventas', status: 'conceptual', stateLabel: 'Conceptual · sin iniciar' },
          { name: 'Contratación', status: 'conceptual', stateLabel: 'Conceptual · sin iniciar' },
          { name: 'Atención al Cliente', status: 'conceptual', stateLabel: 'Conceptual · sin iniciar' }
        ],
        details: [
          'El control de inventario y vencimientos en tiendas es una línea futura, no una capacidad disponible.'
        ]
      },
      {
        group: 'direct-departments',
        name: 'Departamento Jurídico',
        kind: 'Área de dependencia directa',
        status: 'conceptual',
        stateLabel: 'Conceptual · sin iniciar',
        summary: 'Sus procesos, servicios y permisos se definirán con las personas responsables.'
      },
      {
        group: 'direct-departments',
        name: 'Departamento de Informática y Comunicaciones',
        kind: 'Área de dependencia directa',
        status: 'development',
        stateLabel: 'En desarrollo',
        summary: 'El área reúne la nueva interfaz, navegación lateral, perfil, configuración, comunicaciones y servicios técnicos que ya cuentan con avances implementados. Varias partes siguen en trabajo local o pendientes de validación.',
        treeItems: [
          {
            name: 'Interfaz y navegación lateral',
            status: 'development',
            stateLabel: 'En desarrollo',
            summary: 'Shell común con Vue 3 y Frappe UI, árbol lateral para módulos y áreas, y espacio principal para la vista seleccionada.',
            details: [
              'La nueva estructura de navegación y las vistas principales están implementadas localmente.',
              'La sincronización, revisión visual completa y comprobaciones generales de accesibilidad siguen pendientes.'
            ]
          },
          {
            name: 'Perfil, configuración y seguridad',
            status: 'development',
            stateLabel: 'En desarrollo',
            summary: 'Menús separados para el perfil del usuario, información institucional, controles de seguridad, accesos y administración de módulos.',
            details: [
              'Las pantallas y controles nuevos se han trabajado localmente; su revisión integral y sincronización aún están pendientes.'
            ]
          },
          {
            name: 'Conexiones a fuentes de datos',
            status: 'development',
            stateLabel: 'En desarrollo',
            summary: 'La configuración de conexiones y sus comprobaciones se presenta con más contexto; las fuentes externas mantienen un enfoque de solo lectura.',
            details: [
              'La conexión con bases SQL reales, certificados de confianza y escenarios de instalación todavía requieren validación operativa.'
            ]
          },
          {
            name: 'Correo institucional y chat',
            status: 'development',
            stateLabel: 'En desarrollo',
            summary: 'Acceso al correo desde la barra de herramientas, directorio institucional, borradores y firma común; el chat tiene una vista reorganizada.',
            details: [
              'El envío con servidor SMTP real, las pruebas de integración y algunas funciones de mensajería privada y avisos siguen pendientes.'
            ]
          },
          {
            name: 'Jerarquía institucional y firma digital',
            status: 'development',
            stateLabel: 'En desarrollo',
            summary: 'Perfil institucional, árbol de cargos y designaciones, directorio, firma de correo y plantillas para informes.',
            details: [
              'El flujo local de PDF permite firmar y verificar con certificados personales P12/PFX; solicita la contraseña al firmar, registra evidencias y contempla retención automática de hasta dos años con aviso previo.',
              'La jerarquía organizativa permanece separada de los permisos del sistema. La activación productiva requiere certificados y listas de revocación vigentes, pruebas reales y validación legal e institucional.'
            ]
          },
          {
            name: 'Gema y Centro del Conocimiento',
            status: 'development',
            stateLabel: 'En desarrollo',
            summary: 'Gema puede pedir aclaraciones ante consultas financieras incompletas; la preparación asistida de documentos permite revisar y guardar como borrador antes de publicar.',
            details: [
              'El chat y las consultas documentales y financieras iniciales tienen avances locales. La asistencia transversal y la cobertura completa del Centro siguen en desarrollo.'
            ]
          },
          {
            name: 'Licencias offline e instalación',
            status: 'development',
            stateLabel: 'En desarrollo',
            summary: 'Flujo local de demo de 10 días, solicitudes de licencia exportables y activación offline con licencias firmadas; también hay una herramienta local de administración y pruebas.',
            details: [
              'La línea Alpha.2 tiene una compilación local del instalador validada en un entorno concreto. Faltan pruebas representativas en distintas plataformas, revisión de migraciones y preparación reproducible de una distribución firmada.',
              'La validación local está reportada, pero el código y la documentación esperan sincronización. La revisión legal/comercial y la firma Authenticode del instalador siguen pendientes.'
            ]
          }
        ]
      },
      {
        group: 'direct-departments',
        name: 'Departamento de Seguridad y Protección',
        kind: 'Área de dependencia directa',
        status: 'conceptual',
        stateLabel: 'Conceptual · sin iniciar',
        summary: 'Sus responsabilidades, servicios y relación con otras áreas se definirán con la organización.'
      },
      {
        group: 'direct-departments',
        name: 'Departamento de Inversiones y Desarrollo',
        kind: 'Área de dependencia directa',
        status: 'conceptual',
        stateLabel: 'Conceptual · sin iniciar',
        summary: 'Sus procesos, responsables y relaciones con otras áreas están pendientes de inventario.'
      }
    ]
  },
  updates: [
    {
      date: '2026-12-17',
      dateLabel: '17 dic. 2026',
      title: 'Nueva interfaz GEMARIS: navegación, perfil y configuración',
      status: 'Avance local · sincronización y revisión visual pendientes',
      paragraphs: [
        'La interfaz se está renovando con Vue 3 y Frappe UI: shell común, árbol lateral para navegar módulos y áreas, y un espacio principal para la vista seleccionada. También avanzan los nuevos menús de Configuración y Perfil, con accesos separados a conexiones de bases de datos, controles de seguridad y administración de módulos.',
        'El bundle del frontend y las comprobaciones locales de tipos se han ejecutado. La adopción visual completa, la revisión general de accesibilidad y la sincronización de estos cambios todavía están pendientes.'
      ],
      note: 'El rediseño está en trabajo local; las vistas y ramas de navegación aún requieren revisión visual completa antes de considerarse listas para uso general.'
    },
    {
      date: '2026-12-17',
      dateLabel: '17 dic. 2026',
      title: 'Correo y chat: acceso más directo y vistas reorganizadas',
      status: 'Implementación local · pruebas de integración pendientes',
      paragraphs: [
        'El correo se abre desde la barra de herramientas e incorpora directorio institucional, borradores y una firma común para los mensajes. El chat de GEMARIS se está reorganizando dentro de la nueva navegación para facilitar el acceso a la asistencia y a la comunicación.',
        'La cola local de correo y la nueva presentación del chat tienen trabajo de implementación. El envío con el servidor SMTP real, la revisión del cliente de correo y algunas funciones de mensajería privada y avisos siguen pendientes.'
      ],
      note: 'La comunicación por correo y chat continúa en desarrollo; las pruebas locales no equivalen a una validación de operación institucional.'
    },
    {
      date: '2026-12-17',
      dateLabel: '17 dic. 2026',
      title: 'Perfil y seguridad: conexiones y datos mejor organizados',
      status: 'Avance local · validación operativa pendiente',
      paragraphs: [
        'Los cambios reorganizan el Perfil y los menús de Configuración para separar conexiones con fuentes de datos, seguridad, información institucional y controles de acceso. La configuración y comprobación de conexiones se presentan con más contexto; las fuentes externas mantienen el enfoque de solo lectura.',
        'Las pantallas y controles nuevos se han trabajado localmente. La conexión con bases SQL reales, certificados de confianza y escenarios de instalación todavía requieren validación operativa.'
      ],
      note: 'No se anuncian conexiones externas aprobadas ni se garantiza compatibilidad con una base o instalación específica.'
    },
    {
      date: '2026-12-17',
      dateLabel: '17 dic. 2026',
      title: 'Jerarquía institucional y documentos con firma digital',
      status: 'Implementación local · validación institucional pendiente',
      paragraphs: [
        'Se avanzó en el perfil institucional, un árbol jerárquico de cargos y designaciones, directorio y firma de correo, y plantillas para informes. El flujo de PDF contempla certificados personales P12/PFX protegidos localmente para firmar y verificar documentos; la contraseña se solicita al firmar. Incluye registro de evidencias y retención automática de hasta dos años, con aviso previo.',
        'La implementación incluye controles por cuenta y mantiene separadas la jerarquía organizativa y los permisos del sistema. La activación productiva aún depende de autoridades y listas de revocación vigentes, pruebas con certificados reales y validación legal.'
      ],
      note: 'La firma visual de un informe no equivale a firma digital. La aceptación legal e institucional de documentos firmados no se da por establecida.'
    },
    {
      date: '2026-12-15',
      dateLabel: '15 dic. 2026',
      title: 'Licencias offline: flujo local implementado y probado',
      status: 'Validación local reportada · sincronización y revisión comercial pendientes',
      paragraphs: [
        'El sistema ya contempla una demo local de 10 días, solicitudes de licencia exportables y activación offline mediante licencias firmadas. También se implementó una herramienta local de administración y pruebas automatizadas del flujo.',
        'El código y la documentación de esta iniciativa siguen pendientes de sincronización con la rama principal. Antes de una oferta comercial quedan por resolver la revisión legal y económica y la firma de distribución del instalador.'
      ],
      note: 'La validación local reportada no convierte la licencia ni el instalador en un producto comercial disponible.'
    },
    {
      date: '2026-12-15',
      dateLabel: '15 dic. 2026',
      title: 'Alpha.2 y el instalador: compilación local verificada',
      status: 'Pruebas locales completadas · certificación y distribución pendientes',
      paragraphs: [
        'La línea 0.1.0-alpha.2 cuenta con una compilación local del instalador y una validación del flujo en un entorno concreto. La base sigue en etapa alpha y continúa el trabajo sobre instalación y administración de GEMARIS.',
        'Aún faltan pruebas representativas en distintas plataformas, revisión de migraciones y preparación reproducible de una distribución firmada.'
      ],
      note: 'El instalador no tiene firma Authenticode y no es una descarga pública. La validación local no certifica compatibilidad general ni aprobación institucional.'
    },
    {
      date: '2026-12-13',
      dateLabel: '13 dic. 2026',
      title: 'Operaciones bancarias: importación, cuadres y comprobantes',
      status: 'Mejoras integradas y ampliaciones locales por sincronizar',
      paragraphs: [
        'Se reforzaron los lectores de estados bancarios, la revisión de operaciones, los cuadres entre fuentes y el calendario de movimientos. También avanzó la generación y trazabilidad de comprobantes; los informes financieros se separan por servicio y respetan permisos propios.',
        'En trabajo local se añadieron controles de comisiones por banco y moneda, validaciones de importes y mejoras al ciclo de importación. Las pruebas focalizadas y el chequeo de tipos pasaron; la sincronización de esos cambios, la revisión visual completa y la validación con datos/servicios de prueba todavía están pendientes.'
      ],
      note: 'Los informes siguen siendo preliminares: no hay conciliación general ni comparación REAL vs. PLAN disponible.'
    },
    {
      date: '2026-10-21',
      dateLabel: '21 oct. 2026',
      title: 'Gema y el Centro de Conocimiento ganan contexto',
      status: 'Capacidades parciales · desarrollo en curso',
      paragraphs: [
        'Cuando una consulta financiera llega incompleta o ambigua, Gema puede pedir los datos que faltan en lugar de escogerlos por su cuenta. El Centro de Conocimiento incorpora preparación asistida de documentos, con revisión y guardado como borrador antes de publicar.',
        'Estas mejoras se suman al chat local y la consulta documental y financiera iniciales. La asistencia transversal y la cobertura completa del Centro siguen en desarrollo.'
      ],
      note: 'La integración de respuestas generales depende del modelo; el contenido y los permisos siguen sujetos a revisión.'
    }
  ]
};
