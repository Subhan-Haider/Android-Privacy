import type { PolicySection } from '../types/policy';

export const privacyPolicySections: PolicySection[] = [
  {
    id: 'introduction',
    number: 1,
    title: 'Introduction',
    shortTitle: 'Introduction',
    paragraphs: [
      'Welcome to the Privacy Policy for this website and Android applications developed and published by S. Tech Studio, created by Subhan Haider. The website-specific practices and app-specific practices are described separately below.',
      'At S. Tech Studio, we believe that transparency is the foundation of digital trust. The purpose of this Privacy Policy is to clearly explain how information may be collected, accessed, processed, stored, transferred, and protected when you download, install, or interact with any of our mobile applications.',
      'Depending on the application, its features, permissions, configuration, and integrated third-party services, certain information may be collected, accessed, stored, or processed. Because each application in our catalog provides distinct functionality-ranging from offline utility tools to cloud-connected software-the actual information processed depends directly on the specific application you use and the features you choose to activate.',
    ],
    callout: {
      type: 'important',
      title: 'Important Legal Notice',
      text: 'This Privacy Policy provides general information regarding data practices for applications published by S. Tech Studio. It is provided for informational and transparency purposes and does not constitute formal legal advice. Not every application published by S. Tech Studio utilizes every service, permission, or feature described in this document.',
    },
  },
  {
    id: 'scope',
    number: 2,
    title: 'Scope of This Policy',
    shortTitle: 'Scope',
    paragraphs: [
      'This Privacy Policy applies to this policy website and to S. Tech Studio Android applications that include a link or reference to this document. The app sections describe practices that may apply in particular applications; they do not mean that this website uses those app features or services.',
      'For this website, the policy covers the pages and links provided here. For apps, it covers data handling in the applications and associated software components. Individual applications may provide additional in-app disclosures, permission prompts, or contextual explanations at the point of feature activation.',
      'Where an individual application contains a specific privacy notice, in-app disclosure, or consent dialog, such specific disclosures supplement this policy. In the event of a direct conflict between an application-specific disclosure and this policy regarding a unique feature, the application-specific disclosure shall prevail for that specific application.',
    ],
    listItems: [
      'Covers this policy website and Android applications published under the developer identity of S. Tech Studio.',
      'Encompasses local on-device operations, cloud interactions, and integrated software development kits (SDKs).',
      'Does not apply to independent third-party websites, external platforms, or third-party hardware manufacturers.',
    ],
  },
  {
    id: 'privacy-first-approach',
    number: 3,
    title: 'Privacy-First Approach',
    shortTitle: 'Privacy Approach',
    paragraphs: [
      'S. Tech Studio is committed to a privacy-conscious engineering philosophy. Our design decisions prioritize user autonomy, minimal data footprints, and explicit consent whenever personal information is handled.',
      'Our architectural principles include the following core tenets:',
    ],
    listItems: [
      'Data Minimization: We aim to collect, process, and retain only the minimal data strictly necessary to fulfill the requested feature or technical requirement.',
      'Local Processing by Default: Wherever technically feasible, features are implemented to execute directly on your device without transmitting your files or inputs to external servers.',
      'No Unnecessary Accounts: Many of our utility applications can be used completely anonymously without requiring user registration, email submission, or profile creation.',
      'No Sale of Personal Information: S. Tech Studio does not sell, rent, monetize, or trade your personal information to data brokers or commercial third parties.',
      'SDK Transparency: We explicitly disclose the third-party libraries and SDKs integrated into our applications so that you understand what external services may process telemetry or advertisements.',
      'Respect for Operating System Controls: We honor all Android runtime permission decisions, background data toggles, and advertising identifier opt-outs.',
    ],
    callout: {
      type: 'note',
      title: 'Realistic Privacy Commitments',
      text: 'While we strive to minimize data collection, we do not claim that S. Tech Studio applications collect zero data under all circumstances. Network access, diagnostic crash logs, push notifications, and advertising-supported free features necessarily involve technical data processing by integrated providers.',
    },
  },
  {
    id: 'information-we-may-collect',
    number: 4,
    title: 'Information We May Collect',
    shortTitle: 'Information We Collect',
    paragraphs: [
      'Depending on the specific application, the permissions you have granted, and the integrated services enabled, information may fall into the following distinct categories:',
    ],
    subsections: [
      {
        id: 'device-information',
        title: 'Device & Hardware Information',
        paragraphs: [
          'When you run our applications, technical characteristics of your mobile hardware and operating system may be accessed or transmitted to ensure software compatibility, correct display rendering, and security verification.',
        ],
        listItems: [
          'Device model, manufacturer, and hardware specifications (e.g., Samsung Galaxy S23, Google Pixel 8).',
          'Android operating system version and build number.',
          'Application version code and package identifier.',
          'Configured device language, locale, and time zone settings.',
          'Network connectivity state (e.g., Wi-Fi, cellular, carrier name, connection speed).',
          'Internet Protocol (IP) address (primarily processed by network servers for routing and approximate regional localization).',
          'Hardware identifiers and mobile advertising identifiers (e.g., Google Advertising ID / AAID), subject to your Android privacy settings.',
        ],
      },
      {
        id: 'usage-information',
        title: 'Usage & Telemetry Information',
        paragraphs: [
          'Applications that integrate telemetry or analytics tools may record aggregated interaction data to help our team understand application health, usability, and feature adoption.',
        ],
        listItems: [
          'Application launch timestamps and session duration.',
          'Screens and views opened within the application.',
          'Buttons, controls, or interactive elements engaged.',
          'User flow through multi-step workflows.',
          'Ad impressions, clicks, and completion rates where advertising is integrated.',
          'Aggregated feature usage frequencies.',
        ],
      },
      {
        id: 'user-provided-information',
        title: 'User-Provided Information',
        paragraphs: [
          'Some applications allow or require you to input information directly to perform their intended function.',
        ],
        listItems: [
          'Email addresses, usernames, or credentials when creating an account in applications that support cloud authentication.',
          'Text, notes, custom tags, or annotations entered into productivity or utility tools.',
          'User-selected media, photos, audio files, or documents chosen through the Android system file picker.',
          'Feedback messages, bug descriptions, and diagnostic logs voluntarily sent to our support desk.',
        ],
      },
      {
        id: 'technical-diagnostics',
        title: 'Technical Diagnostics & Crash Reports',
        paragraphs: [
          'To maintain stability and fix software errors promptly, applications may generate automatic diagnostic reports when an unexpected crash, freeze, or exception occurs.',
        ],
        listItems: [
          'Stack traces showing the exact code line where an unhandled error occurred.',
          'Device memory utilization and free storage space at the moment of failure.',
          'CPU architecture and battery optimization state.',
          'Application lifecycle state (foreground vs. background) when the error occurred.',
        ],
      },
      {
        id: 'location-information',
        title: 'Location Information',
        paragraphs: [
          'We make an explicit distinction between approximate location and precise location:',
          'Approximate Location: Derived automatically by network servers and advertising SDKs from your IP address or mobile network code. This typically identifies your country, administrative region, or broad metropolitan area. It does not reveal your precise physical address.',
          'Precise Location: Refers to high-accuracy GPS coordinates or Wi-Fi beacon triangulation. S. Tech Studio applications do not access precise GPS location unless a specific application feature inherently requires it (for example, localized sensor mapping or regional discovery). Access to precise location is gated behind explicit Android runtime permission prompts (ACCESS_FINE_LOCATION), which you may deny or revoke at any time.',
        ],
      },
    ],
  },
  {
    id: 'information-we-do-not-intentionally-collect',
    number: 5,
    title: 'Information We Do Not Intentionally Collect',
    shortTitle: 'Excluded Information',
    paragraphs: [
      'S. Tech Studio designs its software with strict boundaries. We intentionally refrain from requesting or collecting sensitive personal data categories that have no bearing on the functional utility of our applications.',
      'Unless an application is explicitly designed with a dedicated, user-consented feature that inherently requires it, we actively avoid collecting:',
    ],
    listItems: [
      'Your personal address book, contact phone numbers, or email contact directories.',
      'Private SMS, MMS, or instant messaging contents stored on your device.',
      'Personal passwords, biometric authentication secrets, or master credentials unrelated to supported in-app authentication.',
      'Government-issued identification numbers, social security numbers, passport records, or national identity card scans.',
      'Financial accounts, credit card numbers, or bank account details (all financial transactions for paid apps or in-app purchases are handled exclusively by Google Play In-App Billing).',
      'Precise real-time GPS tracking when an app does not provide a location-dependent function.',
      'Protected health information or medical diagnostic records.',
    ],
    callout: {
      type: 'note',
      title: 'Third-Party Processing Distinction',
      text: 'While S. Tech Studio does not collect or inspect such data, users should recognize that third-party services (such as Google Play services, Android OS system components, or payment gateways) maintain their own independent data architectures governed by their respective corporate privacy policies.',
    },
  },
  {
    id: 'local-processing-offline-functionality',
    number: 6,
    title: 'Local Processing and Offline Functionality',
    shortTitle: 'Local Processing',
    paragraphs: [
      'A key engineering priority across our Android application catalog is maximizing on-device computation. Whenever a feature can be executed locally on your mobile processor, we avoid routing your content through remote cloud servers.',
      'Local processing applies to multiple operational layers:',
    ],
    listItems: [
      'Local File Transformations: Operations such as document conversion, image resizing, media playback, text manipulation, and calculation run locally within the application sandbox.',
      'Offline Utility Features: Applications designated as offline utilities do not require an active internet connection to execute their core capabilities.',
      'Local Configuration & State: Application settings, user preferences, theme options, and recent history are saved locally using Android SharedPreferences, Jetpack DataStore, or local SQLite/Room databases.',
      'Temporary Caching: Cache files created during media processing or file manipulation are stored within the application-specific internal cache directory and cleared automatically by the system or upon in-app cache reset.',
      'No Automatic Uploads: Granting an application permission to read a photo, video, or document through the Android Storage Access Framework or Photo Picker does NOT automatically upload that file to S. Tech Studio servers. Files remain entirely local to your device unless you explicitly trigger an online sharing or cloud synchronization action.',
    ],
  },
  {
    id: 'internet-and-network-access',
    number: 7,
    title: 'Internet and Network Access',
    shortTitle: 'Internet Access',
    paragraphs: [
      'Many Android applications require the standard android.permission.INTERNET declaration in their AndroidManifest.xml. This permission enables network sockets so that the application can communicate across the internet.',
      'Applications developed by S. Tech Studio may require network connectivity for the following legitimate purposes:',
    ],
    listItems: [
      'Remote API Requests: Fetching dynamic content, online documentation, weather information, or web resources required by the application.',
      'Push Notification Delivery: Maintaining an active socket connection with Google Firebase Cloud Messaging (FCM) or OneSignal to receive timely alerts and announcements.',
      'Advertising Services: Loading banner, interstitial, or rewarded video ads via Google AdMob in free, ad-supported application releases.',
      'Account Services & Cloud Sync: Authenticating users and synchronizing cloud data through Firebase Authentication and Cloud Firestore / Realtime Database.',
      'Diagnostics & Stability: Transmitting automated crash stack traces and performance telemetry to Firebase Crashlytics to resolve software defects.',
      'Integrity & Anti-Abuse: Verifying application authenticity via Google Play Integrity and Firebase App Check to prevent pirated or tampered application execution.',
    ],
  },
  {
    id: 'google-admob',
    number: 8,
    title: 'Google AdMob & Mobile Advertising',
    shortTitle: 'Google AdMob',
    paragraphs: [
      'To support the continuous development, maintenance, and distribution of free mobile applications, certain applications developed by S. Tech Studio integrate Google AdMob, an advertising service provided by Google LLC.',
      'Google AdMob helps developers monetize applications by serving banner, interstitial, native, or rewarded video advertisements. AdMob operates by integrating the Google Mobile Ads SDK into the application.',
    ],
    subsections: [
      {
        id: 'admob-data-collected',
        title: 'Information Processed by Google AdMob',
        paragraphs: [
          'Depending on your region, consent selections, and Android system settings, Google AdMob and its advertising partners may collect and process:',
        ],
        listItems: [
          'IP addresses, used for approximate geolocation (city or regional level) and network quality assessment.',
          'Google Advertising ID (AAID), a user-resettable unique identifier for advertising on Android devices.',
          'Application usage metrics, including ad impressions, clicks, video completion rates, and viewability data.',
          'Device identifiers, operating system version, device model, and carrier network.',
          'Diagnostic information and fraud prevention signals to detect invalid traffic and click abuse.',
        ],
      },
      {
        id: 'admob-personalization',
        title: 'Personalized vs. Non-Personalized Advertisements',
        paragraphs: [
          'Personalized Ads: Deliver advertisements tailored to your interests, search history, and app usage across different services. These ads rely on the Google Advertising ID and cross-app tracking.',
          'Non-Personalized Ads: While non-personalized ads do not use your historical profile for ad targeting, they still utilize contextual information (such as the current app context, coarse location, or language) and technical identifiers necessary for frequency capping, aggregated reporting, and combatting ad fraud.',
        ],
      },
      {
        id: 'admob-controls',
        title: 'User Advertising Controls & Official Resources',
        paragraphs: [
          'You retain full control over advertising identifiers on your Android device. You may reset or delete your Advertising ID at any time by navigating to:',
          'Settings > Google > Ads (or Settings > Security & Privacy > Privacy > Ads) and selecting "Reset advertising ID" or "Delete advertising ID". In newer Android versions, you may also disable personalized ads system-wide.',
          'For further information regarding Google advertising technologies and privacy practices, please consult the official resources below:',
        ],
        links: [
          {
            text: 'Google AdMob Official Overview',
            url: 'https://admob.google.com/',
            description: 'Learn about the AdMob advertising platform.',
          },
          {
            text: 'Google Privacy Policy',
            url: 'https://policies.google.com/privacy',
            description: 'Comprehensive overview of how Google handles data across services.',
          },
          {
            text: 'How Google Uses Information from Sites or Apps',
            url: 'https://policies.google.com/technologies/ads',
            description: 'Detailed explanation of Google ad technologies in partner applications.',
          },
          {
            text: 'Google My Ad Center',
            url: 'https://myadcenter.google.com/',
            description: 'Manage your personalized advertising preferences across Google services.',
          },
        ],
      },
    ],
    callout: {
      type: 'info',
      title: 'Application-Specific AdMob Integration',
      text: 'Not all applications published by S. Tech Studio contain AdMob or display advertisements. Premium, ad-free utility applications and offline tools do not include advertising SDKs.',
    },
  },
  {
    id: 'google-firebase-services',
    number: 9,
    title: 'Google Firebase Services',
    shortTitle: 'Firebase Services',
    paragraphs: [
      'Google Firebase is a comprehensive application development platform provided by Google LLC. S. Tech Studio utilizes selected Firebase services in certain applications to enhance stability, deliver real-time features, authenticate users, and monitor application health.',
      'Important Notice: Not every Firebase service listed below is used in every application. Each application integrates only the specific components required for its stated features. Review the individual subsections below to understand how each service operates:',
    ],
    subsections: [
      {
        id: 'firebase-fcm',
        title: 'Firebase Cloud Messaging (FCM)',
        paragraphs: [
          'Firebase Cloud Messaging is used to securely send push notifications and in-app messages to Android devices. To route notifications to your specific device, FCM generates a unique, randomly created registration token (FCM token).',
          'This token allows Google servers to address notification payloads to your app instance. It does not contain your legal name, physical address, or phone number.',
        ],
        links: [
          {
            text: 'Firebase Cloud Messaging Documentation',
            url: 'https://firebase.google.com/docs/cloud-messaging',
          },
        ],
      },
      {
        id: 'firebase-crashlytics',
        title: 'Firebase Crashlytics',
        paragraphs: [
          'Firebase Crashlytics is an automated real-time crash reporter that helps us diagnose and repair stability defects. When a crash occurs, Crashlytics records stack traces, device hardware models, Android OS versions, and the timestamp of the event.',
          'These diagnostic dumps do not contain your personal documents or sensitive text inputs.',
        ],
        links: [
          {
            text: 'Firebase Crashlytics Documentation',
            url: 'https://firebase.google.com/docs/crashlytics',
          },
        ],
      },
      {
        id: 'firebase-analytics',
        title: 'Firebase Analytics (Google Analytics for Firebase)',
        paragraphs: [
          'Firebase Analytics provides aggregated metrics on how users navigate and interact with our applications. It collects event counters, screen view counts, session durations, and general device parameters.',
          'This information helps us prioritize future feature development and optimize user experience.',
        ],
        links: [
          {
            text: 'Firebase Analytics Documentation',
            url: 'https://firebase.google.com/docs/analytics',
          },
        ],
      },
      {
        id: 'firebase-auth',
        title: 'Firebase Authentication',
        paragraphs: [
          'For applications that provide multi-device synchronization or personalized accounts, Firebase Authentication manages user registration and secure login sessions. It supports email/password authentication and federated identity providers such as Google Sign-In.',
          'Firebase Authentication stores your account unique identifier (UID), email address, creation timestamp, and last login time.',
        ],
        links: [
          {
            text: 'Firebase Authentication Documentation',
            url: 'https://firebase.google.com/docs/auth',
          },
        ],
      },
      {
        id: 'firebase-firestore',
        title: 'Cloud Firestore',
        paragraphs: [
          'Cloud Firestore is a flexible, scalable NoSQL cloud database used to store and synchronize user-generated data for cloud-enabled applications. Data stored in Firestore is associated with your authenticated account UID and encrypted at rest.',
        ],
        links: [
          {
            text: 'Cloud Firestore Documentation',
            url: 'https://firebase.google.com/docs/firestore',
          },
        ],
      },
      {
        id: 'firebase-realtime-database',
        title: 'Firebase Realtime Database',
        paragraphs: [
          'Firebase Realtime Database is a cloud-hosted database that stores data as JSON and synchronizes changes in real time across all connected clients. It enables collaborative or low-latency multi-device updates.',
        ],
        links: [
          {
            text: 'Firebase Realtime Database Documentation',
            url: 'https://firebase.google.com/docs/database',
          },
        ],
      },
      {
        id: 'firebase-perf',
        title: 'Firebase Performance Monitoring',
        paragraphs: [
          'Firebase Performance Monitoring measures application startup time, network request success rates, payload sizes, and screen rendering frame drops. This telemetry pinpoint performance bottlenecks across various mobile hardware configurations.',
        ],
        links: [
          {
            text: 'Firebase Performance Monitoring Documentation',
            url: 'https://firebase.google.com/docs/perf-mon',
          },
        ],
      },
      {
        id: 'firebase-remote-config',
        title: 'Firebase Remote Config',
        paragraphs: [
          'Firebase Remote Config allows our developers to modify application behavior, default settings, and feature flags without publishing a new APK or app update to the Google Play Store. It periodically syncs lightweight key-value configuration variables.',
        ],
        links: [
          {
            text: 'Firebase Remote Config Documentation',
            url: 'https://firebase.google.com/docs/remote-config',
          },
        ],
      },
      {
        id: 'firebase-app-check',
        title: 'Firebase App Check',
        paragraphs: [
          'Firebase App Check safeguards our backend infrastructure by verifying that incoming API traffic originates from genuine, untampered instances of our applications. It utilizes device attestation mechanisms such as Google Play Integrity.',
        ],
        links: [
          {
            text: 'Firebase App Check Documentation',
            url: 'https://firebase.google.com/docs/app-check',
          },
        ],
      },
    ],
    links: [
      {
        text: 'Firebase Privacy and Security Overview',
        url: 'https://firebase.google.com/support/privacy',
        description: 'Comprehensive details on Firebase data privacy and security commitments.',
      },
      {
        text: 'Google Privacy Policy',
        url: 'https://policies.google.com/privacy',
        description: 'Google master privacy policy governing Firebase infrastructure.',
      },
    ],
  },
  {
    id: 'onesignal-push-notifications',
    number: 10,
    title: 'OneSignal Push Notifications',
    shortTitle: 'OneSignal',
    paragraphs: [
      'Certain mobile applications published by S. Tech Studio use OneSignal, a cross-platform messaging and customer engagement service operated by OneSignal, Inc., to manage and deliver push notifications.',
      'OneSignal allows us to send important announcements, feature updates, operational reminders, and application status alerts directly to your Android device.',
    ],
    subsections: [
      {
        id: 'onesignal-information-processed',
        title: 'Information Processed by OneSignal',
        paragraphs: [
          'To ensure accurate message dispatch and subscription management, the OneSignal SDK may collect and process:',
        ],
        listItems: [
          'Randomly generated Player IDs and Subscription Identifiers assigned by OneSignal.',
          'Device push tokens provided by Android system messaging layers (FCM).',
          'Internet Protocol (IP) address for regional routing and language localization.',
          'Device model, manufacturer, and Android operating system version.',
          'Application version code and package identifier.',
          'Notification delivery confirmations, message open events, and button interactions.',
          'Configured device language, country code, and time zone.',
        ],
      },
      {
        id: 'onesignal-architecture',
        title: 'Interaction with Android & Firebase Cloud Messaging',
        paragraphs: [
          'On Android devices, OneSignal operates in conjunction with Firebase Cloud Messaging (FCM). When a notification is generated, OneSignal orchestrates the dispatch pipeline and utilizes FCM infrastructure to deliver the payload to your handset.',
          'Clarification: Push tokens and subscription identifiers are purely technical communication endpoints. They do not constitute your personal legal name, physical home address, or private email address.',
        ],
      },
      {
        id: 'onesignal-management',
        title: 'Managing Notification Preferences',
        paragraphs: [
          'You hold full control over whether any S. Tech Studio application can display push notifications. On Android 13 (API level 33) and higher, applications must request runtime permission (POST_NOTIFICATIONS) before presenting any notification.',
          'You may revoke or adjust notification permissions at any time via Android system settings: Settings > Apps > [Application Name] > Notifications.',
        ],
        links: [
          {
            text: 'OneSignal Official Website',
            url: 'https://onesignal.com/',
            description: 'Visit the OneSignal official home page.',
          },
          {
            text: 'OneSignal Privacy Policy',
            url: 'https://onesignal.com/privacy_policy',
            description: 'Read the complete OneSignal privacy policy.',
          },
          {
            text: 'OneSignal Technical Documentation',
            url: 'https://documentation.onesignal.com/',
            description: 'Technical architecture and developer documentation.',
          },
        ],
      },
    ],
    callout: {
      type: 'info',
      title: 'Conditional Service Usage',
      text: 'OneSignal is not integrated into every application published by S. Tech Studio. Applications that do not require broadcast updates, content alerts, or remote reminders do not include the OneSignal SDK.',
    },
  },
  {
    id: 'third-party-apis-and-services',
    number: 11,
    title: 'Third-Party APIs and External Services',
    shortTitle: 'Third-Party APIs',
    paragraphs: [
      'To provide specialized online capabilities-such as weather forecasts, geographical maps, dictionary definitions, content delivery, or external media streaming-certain applications may interface directly with third-party Application Programming Interfaces (APIs).',
      'When an application initiates a request to an external API provider:',
    ],
    listItems: [
      'Your device transmits standard network headers, including your IP address and user-agent string, to the external API endpoint.',
      'The API provider processes your specific query (e.g., city name for weather or search term for documentation) to return the requested payload.',
      'Such third-party services operate under their own independent terms of service and privacy policies.',
      'S. Tech Studio encourages users to review the privacy documentation of third-party platforms with which they interact.',
    ],
  },
  {
    id: 'analytics-and-tracking',
    number: 12,
    title: 'Analytics and Tracking Disclosures',
    shortTitle: 'Analytics & Tracking',
    paragraphs: [
      'We distinguish clearly between first-party operational telemetry and third-party commercial tracking networks.',
      'Where analytics are implemented in our applications (e.g., through Firebase Analytics), data is used exclusively to measure aggregated performance metrics, diagnose navigation stumbling blocks, and understand which features are utilized most frequently.',
      'Explicit Confirmation: S. Tech Studio does not operate an independent cross-application behavioral tracking network across multiple unrelated applications, nor do we build shadow profiles on users across third-party websites unless explicitly introduced, disclosed, and consented to in accordance with applicable legal frameworks.',
    ],
  },
  {
    id: 'crash-reports-and-diagnostics',
    number: 13,
    title: 'Crash Reports and Diagnostics',
    shortTitle: 'Crash Reports',
    paragraphs: [
      'Software defects, memory allocation exceptions, and unexpected hardware combinations can occasionally result in application crashes or Application Not Responding (ANR) events.',
      'When an application crashes, an automated crash report may be captured by services such as Firebase Crashlytics or Google Play Vitals. These reports contain critical diagnostic metadata:',
    ],
    listItems: [
      'The precise stack trace pointing to the executing code instructions at the instant of failure.',
      'Device model, GPU architecture, screen density, and Android OS patch level.',
      'System memory availability and storage status.',
      'Thread state and background/foreground application status.',
    ],
    callout: {
      type: 'note',
      title: 'Bug Fixing Commitment',
      text: 'Diagnostic crash reports are retained exclusively for technical triage, debugging, and software stabilization. They are never repurposed for marketing or behavioral profiling.',
    },
  },
  {
    id: 'device-permissions',
    number: 14,
    title: 'Android Device Permissions',
    shortTitle: 'Device Permissions',
    paragraphs: [
      'Android applications require specific permissions to access sensitive device capabilities, hardware sensors, or protected data repositories. In modern Android versions, sensitive permissions are gated by dynamic runtime permission prompts.',
      'Below is a comprehensive guide to standard Android permissions that may be requested by various applications developed by S. Tech Studio:',
    ],
    listItems: [
      'INTERNET (android.permission.INTERNET): Allows the application to open network sockets for cloud synchronization, API calls, push notifications, and advertising where enabled.',
      'ACCESS_NETWORK_STATE (android.permission.ACCESS_NETWORK_STATE): Allows the app to verify whether an active Wi-Fi or cellular connection exists before attempting network calls.',
      'POST_NOTIFICATIONS (android.permission.POST_NOTIFICATIONS): Required on Android 13 and above to display alerts, status updates, or reminders in the system notification shade.',
      'CAMERA (android.permission.CAMERA): Requested strictly if an application includes document scanning, photo capture, QR/barcode scanning, or visual processing features.',
      'RECORD_AUDIO (android.permission.RECORD_AUDIO): Requested only if an application provides audio recording, sound analysis, voice memo capture, or speech-to-text processing.',
      'READ_MEDIA_IMAGES / READ_MEDIA_VIDEO / READ_MEDIA_AUDIO: Allows the application to read user-selected media for local viewing, editing, or transformation.',
      'READ_EXTERNAL_STORAGE / WRITE_EXTERNAL_STORAGE: Used in legacy Android releases to open or save user-designated documents and project files.',
      'ACCESS_COARSE_LOCATION / ACCESS_FINE_LOCATION: Requested only if an application requires geographic coordinates for mapping, navigation, or localized sensor operations.',
      'BLUETOOTH / BLUETOOTH_CONNECT (android.permission.BLUETOOTH_CONNECT): Used exclusively in applications that interface with external wireless peripherals, sensors, or companion hardware.',
      'READ_CONTACTS (android.permission.READ_CONTACTS): Only requested if an application specifically provides contact backup or phonebook utility features. Most S. Tech Studio apps do not request contact permissions.',
    ],
    callout: {
      type: 'info',
      title: 'Contextual Permission Requests',
      text: 'Not every application uses every permission. Permissions are requested only when you trigger a feature that strictly necessitates that capability. You can revoke any granted permission at any time through Android System Settings > Apps > [App Name] > Permissions.',
    },
  },
  {
    id: 'how-we-use-information',
    number: 15,
    title: 'How We Use Information',
    shortTitle: 'How We Use Info',
    paragraphs: [
      'S. Tech Studio processes technical and user-provided information solely for legitimate, operational, and development purposes. Our uses include:',
    ],
    listItems: [
      'Providing Core Functionality: Delivering the specific utilities, tools, calculations, or media features offered by each application.',
      'Service Maintenance & Reliability: Monitoring application uptime, server response rates, and database synchronization.',
      'Bug Remediation & Software Optimization: Diagnosing crash reports, analyzing memory leaks, and releasing patches to enhance stability.',
      'Security & Abuse Prevention: Protecting application backends, combating fraud, validating APK integrity, and preventing denial-of-service attempts.',
      'Notification Dispatch: Delivering requested alerts, reminders, and important developer announcements through push channels.',
      'Advertising Delivery: Presenting contextual or interest-based advertisements in free applications via Google AdMob where integrated.',
      'Account Management: Authenticating users, maintaining persistent preferences, and securing cloud-stored data.',
      'Customer Support: Responding to user inquiries, troubleshooting reports, and feature requests submitted through https://support.subhanh.com.',
      'Legal & Regulatory Compliance: Complying with applicable statutory requirements, copyright notices, and law enforcement requests.',
    ],
  },
  {
    id: 'information-sharing',
    number: 16,
    title: 'Information Sharing and Disclosure',
    shortTitle: 'Information Sharing',
    paragraphs: [
      'S. Tech Studio does not sell, rent, lease, or monetize your personal information to commercial data brokers. We share information only under specific, legitimate circumstances outlined below:',
    ],
    listItems: [
      'Google Services (AdMob & Firebase): Technical identifiers, telemetry, and advertising metrics are processed by Google LLC as an infrastructure and advertising vendor.',
      'OneSignal: Device tokens and notification engagement telemetry are processed by OneSignal, Inc. for push notification orchestration.',
      'Cloud Infrastructure & Hosting: Cloud databases, file storage, and serverless functions may be hosted on infrastructure provided by Google Cloud or authorized cloud hosting vendors.',
      'Payment Processors: In-app purchase verification and subscriptions are handled entirely by Google Play In-App Billing; S. Tech Studio does not receive or store your raw payment card credentials.',
      'Third-Party API Providers: When you query external services (such as weather or mapping APIs), query parameters and IP addresses are transmitted to those respective providers.',
      'Legal Obligations: We may disclose information if required to do so by applicable law, regulation, subpoena, court order, or official governmental request.',
      'Protection of Rights & Safety: Information may be disclosed when necessary to enforce our terms, investigate fraud, or protect the safety and security of users or the public.',
    ],
    callout: {
      type: 'important',
      title: 'Zero Sale of Personal Data',
      text: 'We uphold an absolute principle: S. Tech Studio does not sell your personal data. We do not participate in commercial data exchange cartels or sell mailing lists.',
    },
  },
  {
    id: 'data-storage-and-retention',
    number: 17,
    title: 'Data Storage and Retention',
    shortTitle: 'Storage & Retention',
    paragraphs: [
      'Most S. Tech Studio apps do not collect or store user data. Some apps may process information when you use an online feature or a connected service. How long that information is kept depends on the app, the type of information, the service provider, and any legal requirements.',
      'Where a service stores information, it may be deleted automatically after 90 days or kept longer when needed for the feature, the provider’s settings, or a legal requirement. We cannot promise the same deletion date for every app or for records held by independent providers.',
    ],
    listItems: [
      'Local Device Storage: Files, databases, cache items, and preferences saved locally on your Android device remain stored until you delete the content, clear the app data, or uninstall the application.',
      'Cloud Records: If an app stores information in an online account or database, it may remain there until you request deletion or it is removed under the service’s automatic retention settings. Some records may be kept for 90 days or longer.',
      'Crash Reports and Analytics: Google and other providers set retention periods for diagnostic and usage records. Depending on the service and its settings, records may be removed after about 90 days or kept longer.',
      'Notification Tokens: A device token may be kept while it is active and removed or replaced after it expires, the app is uninstalled, or the notification service updates it.',
    ],
  },
  {
    id: 'data-deletion',
    number: 18,
    title: 'Data Deletion and User Rights',
    shortTitle: 'Data Deletion',
    paragraphs: [
      'Most of our apps do not collect or store user data. If an app has an account or online feature that stores your information, you can ask us to delete it. Send your request through https://support.subhanh.com or email hello@subhanh.com.',
      'To help us find the right app and account, include the app name, the account email address or user ID if you have one, and a short description of what you want deleted. Do not send your password or other sensitive information. We may ask for reasonable details to confirm that the request is yours.',
      'We will review the request and delete information we control when we can. Information held by an outside service may take longer to remove and can follow that provider’s retention schedule. Some information may need to be kept longer if the law requires it.',
      'Information stored only on your phone can be removed through Android settings using the steps below. This does not necessarily remove information already held by an online service.',
    ],
    subsections: [
      {
        id: 'local-data-deletion',
        title: 'Deleting Locally Stored Information',
        paragraphs: [
          'You can immediately purge all local data, cached media, offline databases, and stored preferences associated with any S. Tech Studio application directly through your Android device settings:',
          '1. Open your Android Settings.',
          '2. Navigate to Apps (or Apps & notifications) > See all apps.',
          '3. Locate and tap the specific S. Tech Studio application.',
          '4. Tap Storage & cache.',
          '5. Tap "Clear storage" (or "Clear data") and "Clear cache".',
          'This action completely resets the application to its original installation state and removes all locally stored user files.',
        ],
      },
      {
        id: 'cloud-account-deletion',
        title: 'Deleting Cloud Data and Accounts',
        paragraphs: [
          'For an app with an account or cloud storage, request account or cloud data deletion through https://support.subhanh.com or by emailing hello@subhanh.com. Include the app name and the account email address or user ID so we can identify the information.',
          'After we review and verify the request, we will remove information we control where possible. Deletion from outside services may follow their own schedule. Some records may remain for 90 days or longer because of automatic retention settings or legal requirements.',
        ],
      },
    ],
    callout: {
      type: 'note',
      title: 'Important Clarification on Third-Party Data',
      text: 'Uninstalling an application removes all local data from your device. However, uninstalling an app does not automatically delete aggregated historical analytics or diagnostic records previously processed by independent third-party services (such as Google AdMob or Firebase) in accordance with their standard retention cycles.',
    },
  },
  {
    id: 'security',
    number: 19,
    title: 'Security and Data Protection',
    shortTitle: 'Security',
    paragraphs: [
      'S. Tech Studio implements reasonable and appropriate technical, administrative, and organizational security measures to protect the confidentiality, integrity, and availability of information processed through our applications.',
      'Our security practices include:',
    ],
    listItems: [
      'Transport Layer Security (TLS/HTTPS): All network communications between our applications and remote endpoints are encrypted in transit using industry-standard TLS protocols.',
      'Android App Sandboxing: Our applications execute within isolated Android application sandboxes, preventing unauthorized applications on your device from inspecting private app storage.',
      'Principle of Least Privilege: Access to backend databases and administrative consoles is strictly limited to authorized developer personnel with multi-factor authentication.',
      'Database Rules & Security Verification: Cloud Firestore and Realtime Database instances utilize strict server-side security rules that enforce user authentication and ownership validation before reading or writing data.',
    ],
    callout: {
      type: 'important',
      title: 'No Guarantee of Absolute Security',
      text: 'While we employ industry-standard security safeguards, no method of transmission over the internet or method of electronic storage is 100% secure. S. Tech Studio cannot guarantee absolute security against all conceivable cyber threats, hardware vulnerabilities, or zero-day exploits.',
    },
  },
  {
    id: 'childrens-privacy',
    number: 20,
    title: "Children's Privacy & Google Play Families Policy",
    shortTitle: "Children's Privacy",
    paragraphs: [
      'Protecting the privacy of children is of paramount importance to S. Tech Studio. We design and distribute our mobile applications in full compliance with applicable child privacy legislation, including the United States Children’s Online Privacy Protection Act (COPPA), the European Union General Data Protection Regulation (GDPR), and the Google Play Families Policy.',
    ],
    subsections: [
      {
        id: 'child-directed-apps',
        title: 'Applications Directed at Children or Families',
        paragraphs: [
          'If an application developed by S. Tech Studio is designated for children or participates in the Google Play Designed for Families program:',
          '1. It does not collect personal information from children without verified parental consent.',
          '2. Any integrated advertising utilizes only Google Play Certified Ad SDKs operating in non-personalized, COPPA-compliant modes.',
          '3. Behavioral profiling, interest-based tracking, and retargeting are strictly prohibited in child-directed environments.',
          '4. Sensitive device permissions (such as precise location or phone state) are disabled.',
        ],
      },
      {
        id: 'general-audience-apps',
        title: 'General Audience Applications',
        paragraphs: [
          'Our general-audience applications are not intended for children under the age of 13 (or under 16 in certain European jurisdictions). We do not knowingly collect personal information from children under these threshold ages.',
          'If a parent, guardian, or caregiver becomes aware that a child has provided us with personal information without required consent, please contact us immediately through our official support website at https://support.subhanh.com. Upon notification, we will take immediate steps to remove the relevant data from our records.',
        ],
      },
    ],
  },
  {
    id: 'international-data-transfers',
    number: 21,
    title: 'International Data Transfers',
    shortTitle: 'International Transfers',
    paragraphs: [
      'S. Tech Studio applications are distributed worldwide via the Google Play Store. When our applications communicate with cloud backends, API servers, or third-party service providers (such as Google LLC or OneSignal, Inc.), your information may be transferred to, stored, and processed in countries other than your country of residence, including the United States of America.',
      'These international jurisdictions may maintain data protection laws that differ from those of your home country. By using our applications, you acknowledge and agree that your technical data may be transferred to and processed by our third-party infrastructure providers in accordance with their contractual commitments, Standard Contractual Clauses (SCCs), and applicable legal transfer mechanisms.',
    ],
  },
  {
    id: 'canadian-privacy-rights',
    number: 22,
    title: 'Canadian Privacy Rights (PIPEDA & Provincial Laws)',
    shortTitle: 'Canadian Rights',
    paragraphs: [
      'For users residing in Canada, S. Tech Studio adheres to the principles set out in the Personal Information Protection and Electronic Documents Act (PIPEDA) and applicable substantially similar provincial privacy legislation (such as Alberta’s PIPA, British Columbia’s PIPA, and Quebec’s Act respecting the protection of personal information in the private sector / Law 25).',
      'In accordance with Canadian privacy standards:',
    ],
    listItems: [
      'Accountability: S. Tech Studio acknowledges responsibility for personal data under its custody and control.',
      'Identifying Purposes: We identify the purposes for which information is collected before or at the time of collection through this policy and in-app prompts.',
      'Consent: We rely on meaningful, informed consent for the collection, use, or disclosure of personal information, except where legal exceptions apply.',
      'Limiting Collection: Collection is restricted to information necessary for identified operational purposes.',
      'Accuracy & Safeguards: We maintain reasonable measures to ensure data accuracy and protect information against loss, theft, and unauthorized access.',
      'Individual Access: Canadian residents have the right to request access to and correction of personal information held by S. Tech Studio by contacting our support desk at https://support.subhanh.com.',
    ],
  },
  {
    id: 'european-privacy-rights',
    number: 23,
    title: 'European Privacy Rights (GDPR & UK GDPR)',
    shortTitle: 'European Rights (GDPR)',
    paragraphs: [
      'If you are a resident of the European Economic Area (EEA), the United Kingdom, or Switzerland, you are entitled to specific statutory rights under Regulation (EU) 2016/679 (General Data Protection Regulation / GDPR) and the UK GDPR.',
    ],
    subsections: [
      {
        id: 'gdpr-legal-bases',
        title: 'Legal Bases for Processing',
        paragraphs: [
          'We process information under one or more of the following lawful bases:',
          '1. Consent (Art. 6(1)(a) GDPR): You have given clear consent for us to process data for a specific purpose (e.g., personalized advertising or optional push notifications).',
          '2. Contractual Necessity (Art. 6(1)(b) GDPR): Processing is necessary to fulfill our obligations to provide the application features you requested.',
          '3. Legitimate Interests (Art. 6(1)(f) GDPR): Processing is necessary for our legitimate interests in debugging software, preventing fraud, maintaining service security, and understanding feature usage, balanced against your fundamental rights.',
          '4. Legal Obligation (Art. 6(1)(c) GDPR): Processing is required to comply with statutory legal mandates.',
        ],
      },
      {
        id: 'gdpr-user-rights',
        title: 'Your Statutory Rights Under GDPR',
        paragraphs: [
          'Under the GDPR, European residents possess the following actionable rights:',
        ],
        listItems: [
          'Right of Access (Art. 15): The right to obtain confirmation as to whether personal data concerning you is being processed, and access to that data.',
          'Right to Rectification (Art. 16): The right to request the correction of inaccurate or incomplete personal data.',
          'Right to Erasure / Right to be Forgotten (Art. 17): The right to obtain the erasure of your personal data without undue delay under specified statutory grounds.',
          'Right to Restriction of Processing (Art. 18): The right to restrict the processing of your data under certain conditions.',
          'Right to Data Portability (Art. 20): The right to receive your personal data in a structured, commonly used, machine-readable format.',
          'Right to Object (Art. 21): The right to object at any time to processing based on legitimate interests or direct marketing.',
          'Right to Withdraw Consent (Art. 7(3)): Where processing is based on consent, you may withdraw consent at any time without affecting the lawfulness of prior processing.',
          'Right to Lodge a Complaint: You have the right to lodge a complaint with a competent Data Protection Supervisory Authority in your EU/EEA member state or the UK Information Commissioner’s Office (ICO).',
        ],
      },
    ],
    callout: {
      type: 'info',
      title: 'Exercising Your GDPR Rights',
      text: 'To exercise any of your GDPR rights regarding S. Tech Studio applications, please submit your formal request via our official support portal at https://support.subhanh.com. We respond to verified requests within statutory timeframes.',
    },
  },
  {
    id: 'california-us-state-privacy-rights',
    number: 24,
    title: 'California and US State Privacy Rights',
    shortTitle: 'US State Privacy Rights',
    paragraphs: [
      'This section supplements our Privacy Policy for residents of California (under the California Consumer Privacy Act of 2018 as amended by the California Privacy Rights Act of 2020 / CCPA/CPRA) and residents of other US states with enacted comprehensive privacy legislation (including Virginia VCDPA, Colorado CPA, Connecticut CTDPA, and Utah UCPA).',
    ],
    subsections: [
      {
        id: 'ccpa-disclosures',
        title: 'California Disclosures & Categories of Information',
        paragraphs: [
          'In the preceding 12 months, S. Tech Studio may have collected the following categories of information as defined under the CCPA, depending on the specific application used:',
          '1. Identifiers: IP address, unique device identifiers, Google Advertising ID, and email address (if voluntarily submitted).',
          '2. Internet or Electronic Network Activity: Application launches, feature interactions, and diagnostic crash logs.',
          '3. Geolocation Data: Coarse approximate location derived from IP address (not precise GPS coordinates unless explicitly permitted for a specific feature).',
        ],
      },
      {
        id: 'ccpa-no-sale',
        title: 'Affirmation Regarding Sale or Sharing of Personal Data',
        paragraphs: [
          'S. Tech Studio does not sell your personal information for monetary compensation.',
          'Under the expanded CPRA definition, the disclosure of advertising identifiers to third-party ad networks (such as Google AdMob) for cross-context behavioral advertising may be considered "sharing". You can opt out of personalized advertising at any time by resetting or deleting your Google Advertising ID in Android settings.',
        ],
      },
      {
        id: 'ccpa-rights',
        title: 'Your Rights Under California Law',
        paragraphs: [
          'California residents have the right to:',
          '• Request to Know: Information about the categories and specific pieces of personal information collected, the sources, purposes, and third parties with whom data is shared.',
          '• Request to Delete: Request deletion of personal information collected from you, subject to legal exceptions.',
          '• Request to Correct: Request correction of inaccurate personal information.',
          '• Non-Discrimination: We will not discriminate against you for exercising any of your statutory privacy rights.',
        ],
      },
    ],
    callout: {
      type: 'info',
      title: 'US Privacy Requests',
      text: 'To submit a consumer request under California or other US state privacy laws, please visit our official support portal at https://support.subhanh.com.',
    },
  },
  {
    id: 'cookies-and-similar-technologies',
    number: 25,
    title: 'Cookies and Tracking Technologies',
    shortTitle: 'Cookies & SDKs',
    paragraphs: [
      'This policy website does not use marketing cookies, behavioral tracking pixels, or third-party web analytics cookies. It requests font files from Google Fonts, which may receive basic connection information when your browser loads them. Other S. Tech Studio products may use cookies or similar technologies as described in product-specific notices.',
      'In our mobile applications, the technology landscape differs fundamentally from web browsers:',
    ],
    listItems: [
      'No Traditional HTTP Cookies: Native Android applications generally do not use browser HTTP cookies to track user behavior.',
      'Mobile SDK Identifiers: Instead of cookies, mobile applications utilize native platform identifiers-such as the Google Advertising ID (AAID), app-specific instance IDs, or push tokens-to support functionality and advertising.',
      'Local App Storage: Native applications utilize sandboxed on-device storage mechanisms (SharedPreferences, DataStore, and SQLite databases) to retain local preferences and session state.',
    ],
  },
  {
    id: 'external-links',
    number: 26,
    title: 'External Links and Third-Party Websites',
    shortTitle: 'External Links',
    paragraphs: [
      'Our mobile applications, documentation pages, and support resources may contain links or references to external websites, online services, or developer tools not owned or operated by S. Tech Studio.',
      'Examples include links to the official Google Privacy Policy, AdMob portal, Firebase documentation, OneSignal portal, or open-source repositories.',
      'S. Tech Studio has no control over, and assumes no responsibility for, the content, privacy policies, practices, or data handling protocols of any third-party websites or services. We encourage users to read the privacy statements of every external website they visit.',
    ],
  },
  {
    id: 'user-choices-and-consent',
    number: 27,
    title: 'User Choices and Privacy Controls',
    shortTitle: 'User Choices',
    paragraphs: [
      'We believe in placing users in full control of their digital footprint. You have multiple practical controls to manage your privacy across Android devices:',
    ],
    listItems: [
      'Android Runtime Permissions: You can inspect, modify, or revoke permissions granted to any S. Tech Studio app at any time via Android Settings > Apps > [App Name] > Permissions.',
      'Push Notification Toggles: You can disable push notifications on a per-app basis via Android Settings > Apps > [App Name] > Notifications.',
      'Google Advertising ID Management: You can reset or delete your advertising identifier at any time via Android Settings > Google > Ads.',
      'In-App Preferences: Applications with customizable analytics or cloud sync features provide in-app toggles to enable or disable optional telemetry.',
      'Data Clearing: You can completely purge all local application data and cached files through Android Settings > Apps > [App Name] > Storage & cache > Clear storage.',
      'Account Deletion Requests: For applications with cloud accounts, you can submit an account and cloud data deletion request through our support portal at https://support.subhanh.com.',
    ],
  },
  {
    id: 'changes-to-this-privacy-policy',
    number: 28,
    title: 'Changes to This Privacy Policy',
    shortTitle: 'Policy Changes',
    paragraphs: [
      'We may update this policy when our apps, features, service providers, or privacy practices change.',
      'When we make a change, we will update the “Last Updated” date near the top of this page. For a major change, we may also post a notice in the app or in its Google Play update notes when practical.',
      'You can check this page and its updated date to see whether the policy has changed.',
    ],
  },
  {
    id: 'application-specific-disclosures',
    number: 29,
    title: 'Application-Specific Disclosures & Architecture',
    shortTitle: 'App Disclosures',
    paragraphs: [
      'Because S. Tech Studio publishes a diverse portfolio of Android applications-ranging from offline calculation utilities and local document editors to connected communication tools-each application incorporates a distinct set of features, SDKs, and permissions.',
      'We reiterate the following core operational principle:',
      'Only the specific services, permissions, and features actually integrated into an individual application apply to that application’s users.',
      'For example:',
    ],
    listItems: [
      'An offline utility tool that does not declare internet permissions does not collect, transmit, or process online information.',
      'An ad-free application does not include the Google AdMob SDK and does not process advertising identifiers.',
      'An application without push notification capabilities does not integrate OneSignal or Firebase Cloud Messaging.',
      'An application without account functionality does not collect email addresses or maintain cloud databases.',
    ],
    callout: {
      type: 'note',
      title: 'Store Listing Verification',
      text: 'Always review the Google Play Store Data Safety section and permissions manifest for each specific application to see the precise list of permissions and SDK integrations active for that individual app.',
    },
  },
  {
    id: 'contact-and-support',
    number: 30,
    title: 'Contact and Official Support',
    shortTitle: 'Contact & Support',
    paragraphs: [
      'If you have any questions, inquiries, concerns, or requests regarding this Privacy Policy, your privacy rights, or the data practices of any application published by S. Tech Studio, please contact us through our official support destination:',
    ],
    subsections: [
      {
        id: 'developer-credentials',
        title: 'Developer Information',
        paragraphs: [
          'Developer / Studio Name: S. Tech Studio',
          'Developer / Creator: Subhan Haider',
          'Email: hello@subhanh.com',
        ],
        links: [
          {
            text: 'Official Support Website (Primary Contact)',
            url: 'https://support.subhanh.com',
            description: 'Submit privacy inquiries, data deletion requests, and support tickets.',
          },
          {
            text: 'Official About Website',
            url: 'https://about.subhanh.com/',
            description: 'Learn more about S. Tech Studio and its creator.',
          },
        ],
      },
    ],
    callout: {
      type: 'important',
      title: 'Official Channel Notice',
      text: 'Please utilize the official support portal (https://support.subhanh.com) as the central destination for all privacy requests, data access or deletion inquiries, and technical support.',
    },
  },
  {
    id: 'third-party-api-connections',
    number: 31,
    title: 'Third-Party API Connections for App Features',
    shortTitle: 'Third-Party API Connections',
    paragraphs: [
      'Some app features may connect to a third-party API address (URL) to get the information or service the feature needs. For example, an app may contact an external service to load online content, look up a result, or provide another connected feature. These connections are only used in apps and features that need them.',
      'When you use one of these features, the app may send the information needed to handle your request, along with basic connection details such as your IP address. The exact information depends on the app, the feature, and the API provider. The provider may process the request under its own privacy policy.',
      'If an app can perform a feature without an internet connection, it may not need to contact a third-party API for that feature. Check the app’s own notices and permissions to learn which online services it uses.',
    ],
  },
  {
    id: 'website-privacy',
    number: 33,
    title: 'Using This Website',
    shortTitle: 'This Website',
    paragraphs: [
      'This website publishes S. Tech Studio policy information. You can read the pages without creating an account or submitting information through a form on this site. If you follow a link to another website, that site handles your visit under its own privacy practices.',
      'The website host may process basic connection information, such as an IP address, request time, and browser details, to deliver pages, maintain security, and diagnose service issues. This site also requests font files from Google Fonts; Google may receive connection information when your browser makes that request. The host’s and Google’s handling of information is governed by their own privacy documentation.',
      'If you contact us through the linked support portal or by email, the information you choose to provide will be used to respond to your request. The support portal and email providers may process information under their own privacy terms.',
    ],
  },
  {
    id: 'final-privacy-commitment',
    number: 34,
    title: 'Final Privacy Commitment',
    shortTitle: 'Privacy Commitment',
    paragraphs: [
      'At S. Tech Studio, our commitment to your digital privacy is not a passive legal disclaimer-it is an active engineering standard. We believe that great software is built on transparency, technical restraint, and deep respect for the individuals who trust our applications every day.',
      'We will continue to engineer software that minimizes unnecessary data collection, embraces local processing wherever technically possible, vets third-party integrations with diligence, and provides you with intuitive, accessible controls over your personal information.',
      'Thank you for using this website and applications developed and published by S. Tech Studio.',
    ],
  },
];
