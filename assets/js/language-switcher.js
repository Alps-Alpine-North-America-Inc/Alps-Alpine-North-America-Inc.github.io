(() => {
  const preferenceKey = "aana_dev_hub_language";
  const guideJapanese = {
    "/getting_started/dual-magnetic-module/": {
      intro: "Alps Alpine デュアルスイッチ磁気センサーボード（Qwiic）は、北極、南極、または磁極が検出されない状態を報告します。Qwiic Connect Systemを介してI2C通信を行い、Alps Alpine SenseKit Arduinoライブラリの<code>SenseKitDualSwitchingMagneticSensor</code>クラスに対応しています。",
      "software-intro": "<p>このリポジトリをArduinoライブラリとしてインストールし、<strong>File &gt; Examples &gt; Alps Alpine SenseKit &gt; DualSwitchingMagneticSensor</strong> を開きます。ボードとシリアルポートを選択してスケッチをアップロードし、9600 baudでシリアルモニターを開きます。</p><p>リンク先のサンプルは<code>begin()</code>と<code>isConnected()</code>を呼び出して開始します。整形済みの磁極検出結果と2つの生スイッチ状態を出力します。以下の短縮スケッチは整形済み読み取りの流れを示します。</p>",
      "functions-summary": "以下は、デュアルスイッチ磁気センサーボード（Qwiic）で使用できる関数と、その機能および使用方法の説明です。",
      "functions-table": "<tr><td><code>begin()</code></td><td>選択したI2Cバスを初期化します。</td></tr><tr><td><code>isConnected()</code></td><td>想定したセンサーボードが応答していることを確認します。</td></tr><tr><td><code>getFormattedValues(&amp;pole)</code></td><td><code>NoPoleDetected</code>、<code>SouthPoleDetected</code>、または<code>NorthPoleDetected</code>を読み取ります。</td></tr><tr><td><code>getRawValues(&amp;values)</code></td><td>南極・北極それぞれのスイッチ出力を読み取ります。</td></tr><tr><td><code>getDetectedMagneticPole()</code></td><td>整形済みの磁極値を直接返します。</td></tr>",
      "functions-note": "<p>生のスイッチ出力はアクティブローです。<code>SwitchDetected</code>（<code>0</code>）は対応する磁極をスイッチが検出していることを示し、<code>SwitchNotDetected</code>（<code>1</code>）は検出していないことを示します。出力を使用する前に、必ず<code>getFormattedValues()</code>または<code>getRawValues()</code>の<code>bool</code>結果を確認してください。</p>",
      "constructor-lead": "デフォルト以外のアドレスまたはI2Cバスを選択するには、コンストラクターに渡します。",
      troubleshooting: "<li><code>isConnected()</code>が失敗する場合は、Qwiicケーブルの向き、電源、SDA、SCL接続を確認し、選択したI2Cアドレスを検証してください。</li><li>磁極が検出されない場合は、磁石を近づけて反対側の磁極面でも試してください。磁場の強さと向きが結果に影響します。</li><li>生のスイッチ状態が逆に見える場合は、アクティブローであることを確認してください。</li>"
    },
    "/getting_started/force-sensor-module/": {
      intro: "Alps Alpine 荷重センサーボード（Qwiic）は、校正済みの荷重（ニュートン）と、その基礎となる増幅差動電圧を報告します。Qwiic Connect Systemを介してI2C通信を行い、Alps Alpine SenseKit Arduinoライブラリの<code>SenseKitForceSensor</code>クラスに対応しています。このクラスはゼロ点校正およびスパン校正も提供します。",
      "software-intro": "<p>このリポジトリをArduinoライブラリとしてインストールし、<strong>File &gt; Examples &gt; Alps Alpine SenseKit &gt; ForceSensor</strong> を開きます。ボードとシリアルポートを選択してスケッチをアップロードし、9600 baudでシリアルモニターを開きます。</p><p>基本サンプルは<code>begin()</code>と<code>isConnected()</code>を呼び出して開始します。整形済みの荷重（ニュートン）と生のアンプ電圧を出力します。以下の短縮スケッチは整形済み読み取りの流れを示します。</p><p>対話式のゼロ点・スパン校正を行うには、<strong>File &gt; Examples &gt; Alps Alpine SenseKit &gt; ForceSensorCalibration</strong> を開きます。このサンプルでは既知の質量（グラム）を入力し、ニュートンへ変換して校正値を出力します。</p>",
      "functions-summary": "以下は、荷重センサーボード（Qwiic）で使用できる関数と、その機能および使用方法の説明です。",
      "functions-table": "<tr><td><code>getFormattedValues(&amp;forceN)</code></td><td>校正済みの荷重をニュートン単位で読み取ります。</td></tr><tr><td><code>getRawValues(&amp;voltageV)</code></td><td>ゼロオフセット補正後のアンプ電圧を読み取ります。</td></tr><tr><td><code>performZeroCalibration()</code></td><td>無負荷時の基準値を設定し、スパン校正をクリアします。</td></tr><tr><td><code>performSpanCalibration(knownForceN)</code></td><td>既知の正の荷重を用いて荷重スケールを設定します。</td></tr><tr><td><code>getCalibrationValues(&amp;values)</code></td><td>傾き、オフセット、ゼロ基準、およびスパン校正の有効状態を読み取ります。</td></tr><tr><td><code>setCalibrationValues(values)</code></td><td>以前に保存した有効な校正値を適用します。</td></tr>",
      "functions-note": "<p>すべての読み取りまたは操作の戻り値を確認してください。ゼロ点、スパン、または校正値設定の操作後は、次の要求を行う前に<code>getDataReady()</code>が<code>0x01</code>を返すまで待ちます。</p>",
      calibration: "<p>センサーに荷重をかけず静止させた状態でゼロ点校正を実行します。<code>getDataReady()</code>が<code>0x01</code>を返すまで待機してから、安定した既知の荷重を加え、<code>performSpanCalibration(knownForceN)</code>を呼び出します。推奨するスパン校正荷重は7～10N（約714～1020g）です。グラム単位の質量は次の式でニュートンへ変換できます。</p><pre><code data-language=\"cpp\">float knownForceN = massGrams * 0.00980665f;</code></pre><p>ゼロ点校正を実行するとスパン校正はクリアされます。校正値は電源断後に保持されないため、<code>getCalibrationValues()</code>で外部に保存し、起動後に<code>setCalibrationValues()</code>で復元してください。</p>",
      troubleshooting: "<li>センサーが見つからない場合は、ケーブル、I2C配線、電源、およびアドレス（デフォルトは<code>0x74</code>）を確認してください。</li><li>無負荷時の読み取りがゼロでない場合は、すべての荷重を取り除き、センサーを静止させてからゼロ点校正を再実行してください。</li><li>校正済みの荷重が不正確な場合は、スパン校正の前にゼロ点校正を再実行し、安定した既知の荷重を使用してください。</li><li>再起動後に校正が消える場合は、アプリケーションで<code>CalibrationValues</code>を保存し、<code>setCalibrationValues()</code>で復元してください。</li>"
    },
    "/getting_started/resistive-position-sensor-module/": {
      intro: "Alps Alpine 抵抗式ポジションセンサーボード（Qwiic）は、角度位置を報告します。Qwiic Connect Systemを介してI2C通信を行い、Alps Alpine SenseKit Arduinoライブラリの<code>SenseKitResistivePositionSensor</code>クラスに対応しています。このクラスは両方の実装バリエーションに対応しており、RDC9は0～260度、RD6は0～320度を報告します。",
      "software-intro": "<p>このリポジトリをArduinoライブラリとしてインストールし、RDC9実装の場合は<strong>File &gt; Examples &gt; Alps Alpine SenseKit &gt; ResistivePositionSensorVariantA</strong>、RD6実装の場合は<strong>ResistivePositionSensorVariantB</strong>を開きます。ボードとシリアルポートを選択してスケッチをアップロードし、9600 baudでシリアルモニターを開きます。</p><p>どちらのサンプルも<code>begin()</code>と<code>isConnected()</code>を呼び出して開始します。整形済みの角度と生の12ビット位置値を出力し、実装バリエーションに対応した生値から角度への変換を示します。RDC9サンプルは0～260度、RD6サンプルは0～320度の範囲を示します。以下の短縮スケッチはRDC9の整形済み読み取りの流れを示します。</p>",
      "functions-summary": "以下は、抵抗式ポジションセンサーボード（Qwiic）で使用できる関数と、その機能および使用方法の説明です。",
      "functions-table": "<tr><td><code>getFormattedValues(&amp;angleDegrees)</code></td><td>ボードで計算した角度を整数の度単位で読み取ります。</td></tr><tr><td><code>getRawValues(&amp;position)</code></td><td>0～4095の12ビット生位置値を読み取ります。</td></tr><tr><td><code>getAngle()</code></td><td>整形済みの角度を直接返します。</td></tr><tr><td><code>getRawPosition()</code></td><td>生の位置値を直接返します。</td></tr><tr><td><code>getVariant()</code></td><td>コンストラクターで設定されたバリエーションを返します。</td></tr>",
      "functions-note": "<p>出力を使用する前に、<code>getFormattedValues()</code>および<code>getRawValues()</code>のBoolean結果を確認してください。コンポーネントの通常の機械的可動範囲外では、予期しない読み取り値になる場合があります。</p>",
      "constructor-lead": "RD6実装では、代わりに<code>SenseKitResistivePositionSensor::VariantB</code>を指定してクラスを生成します。デフォルト以外のアドレスを使用する場合は、バリエーションとアドレスを指定してください。",
      troubleshooting: "<li><code>isConnected()</code>が失敗する場合は、ケーブル、I2C配線、電源、選択したボード実装、およびアドレスを確認してください。</li><li>角度範囲が正しくない場合は、選択したRDC9またはRD6の実装が搭載ボードと一致していることを確認してください。</li><li>読み取り値が不安定な場合は、機械的な結合を確認し、アクチュエーターを規定の可動範囲内で使用してください。</li>"
    },
    "/getting_started/thumbpointer-module/": {
      intro: "Alps Alpine ThumbPointer HMIボード（Qwiic）は、統合プッシュスイッチを備えた2軸の親指操作コントロールです。<code>SenseKitThumbPointer</code>は、正規化されたX/Y位置、スイッチ状態、生の12ビットアナログ読み取り値を返し、中心校正機能を提供します。",
      "software-intro": "<p>このリポジトリをArduinoライブラリとしてインストールし、<strong>File &gt; Examples &gt; Alps Alpine SenseKit &gt; ThumbPointer</strong> を開きます。ボードとシリアルポートを選択してスケッチをアップロードし、9600 baudでシリアルモニターを開きます。</p><p>基本サンプルは<code>begin()</code>と<code>isConnected()</code>を呼び出して開始します。整形済みのX/Y位置とスイッチ状態に加え、生の12ビットX/Y読み取り値とアクティブローの生スイッチ状態を出力します。以下の短縮スケッチは整形済み読み取りの流れを示します。</p><p>起動時にニュートラルな機械中心を設定する必要がある場合は、<strong>File &gt; Examples &gt; Alps Alpine SenseKit &gt; ThumbPointerCalibration</strong> を開きます。このサンプルは中心校正を要求し、ボードが準備完了を報告するまで待機してから、校正済みの整形X/Y位置を出力します。</p>",
      "functions-summary": "以下は、ThumbPointer HMIボード（Qwiic）で使用できる関数と、その機能および使用方法の説明です。",
      "functions-table": "<tr><td><code>getFormattedValues(&amp;values)</code></td><td>-1～1の正規化X/Y値とアクティブハイのスイッチ状態を読み取ります。</td></tr><tr><td><code>getRawValues(&amp;values)</code></td><td>0～4095の生X/Y値とアクティブローの生スイッチ状態を読み取ります。</td></tr><tr><td><code>performBuiltInCalibration()</code></td><td>現在の機械中心を整形位置のゼロとして設定します。</td></tr><tr><td><code>getFormattedXPosition() / getFormattedYPosition()</code></td><td>整形済みの軸値を直接読み取ります。</td></tr><tr><td><code>getRawXPosition() / getRawYPosition()</code></td><td>生の軸値を直接読み取ります。</td></tr>",
      "functions-note": "<p>整形済みデータでは<code>0</code>が中心であり、押下時のスイッチは<code>SwitchPressed</code>（<code>1</code>）です。生のスイッチはアクティブローで、<code>0</code>は押下、<code>1</code>は未押下を意味します。出力を使用する前に、<code>get...Values()</code>関数のBoolean戻り値を必ず確認してください。</p>",
      calibration: "<p>コントロールを機械的中心で触れずに保ち、<code>performBuiltInCalibration()</code>を呼び出します。読み取りを要求する前に、<code>getDataReady()</code>が<code>0x01</code>を返すまで待機してください。中心校正は電源投入時にクリアされるため、アプリケーションで必要な場合はシステム起動時に繰り返してください。</p>",
      troubleshooting: "<li>ボードが見つからない場合は、Qwiic/I2C接続、電源、および選択したアドレスを確認してください。</li><li>中心の読み取り値がずれている場合は、コントロールを機械的中心で触れずに保って中心校正を実行してください。</li><li>押下状態が反転して見える場合は、アクティブハイの整形済みスイッチとアクティブローの生スイッチを区別してください。</li>"
    }
  };
  const japanese = {
    "North America": "北米",
    "Development Hub": "開発ハブ",
    "Alps Alpine Development Hub home": "Alps Alpine Development Hub ホーム",
    "Alps Alpine logo": "Alps Alpineロゴ",
    "Primary navigation": "主要ナビゲーション",
    "Home": "ホーム",
    "Products": "製品",
    "About": "会社情報",
    "Contact": "お問い合わせ",
    "GitHub": "GitHub",
    "Company Website": "企業サイト",
    "Alps Alpine North America, Inc.": "アルプスアルパイン ノースアメリカ株式会社",
    "Copyright (c) 2026 Alps Alpine North America, Inc.": "Copyright (c) 2026 Alps Alpine North America, Inc.",
    "Development Initiative": "開発イニシアチブ",
    "Innovating Value for Humans and Society on a Brighter Planet": "人々と社会に、より明るい未来のための価値を創造します",
    "Company Overview": "企業概要",
    "Engineering development building blocks for connected products.": "コネクテッド製品のためのエンジニアリング開発基盤。",
    "Alps Alpine North America's goal is to provide access to development resources designed to simplify prototyping, accelerate validation, and support a smoother path from concept to connected product integration.": "アルプスアルパイン ノースアメリカは、試作を簡素化し、検証を加速し、構想からコネクテッド製品の統合までを円滑に進めるための開発リソースを提供します。",
    "Customer enablement starts with clearer access to tools and examples.": "ツールとサンプルへの分かりやすいアクセスから、お客様の開発支援を始めます。",
    "Provide customers with a clearer path to the tools, examples, and guidance they need to begin development faster. This space highlights resources that reduce setup friction, simplify proof-of-concept work, and support more confident experimentation with Alps Alpine connected product solutions.": "開発開始に必要なツール、サンプル、ガイダンスへ、お客様がより明確にアクセスできるようにします。ここでは、セットアップの負担を減らし、概念実証を簡素化し、アルプスアルパインのコネクテッド製品ソリューションを安心して評価できるリソースを紹介します。",
    "Development Products": "開発製品",
    "Access tools, modules, and examples that support faster evaluation and integration.": "評価と統合をより迅速に進めるためのツール、モジュール、サンプルにアクセスできます。",
    "About Us": "会社情報",
    "Learn how Alps Alpine supports connected product development through engineering expertise and innovation.": "アルプスアルパインがエンジニアリングの専門性とイノベーションを通じてコネクテッド製品の開発を支援する方法をご紹介します。",
    "Contact Us": "お問い合わせ",
    "Reach out to discuss resources, technical questions, or project support.": "リソース、技術的なご質問、プロジェクト支援についてお問い合わせください。",
    "Evaluation Made Simple": "評価をよりシンプルに",
    "Through development kits and a growing series of available component boards, it is now quicker and easier than ever to evaluate Alps Alpine components. These solutions are designed to be user-friendly, require minimal technical setup, and are supported by open-source resources to help make evaluation and integration faster, smoother, and more accessible.": "開発キットと拡充を続けるコンポーネントボードにより、アルプスアルパイン製品の評価をこれまで以上に迅速かつ容易に行えます。これらのソリューションは使いやすさを重視し、技術的なセットアップを最小限に抑え、オープンソースのリソースによって評価と統合をより速く、円滑で、利用しやすいものにします。",
    "Featured Development Platforms": "注目の開発プラットフォーム",
    "Alps Alpine Valley - Development Kit": "Alps Alpine Valley 開発キット",
    "Starter Platform": "スタータープラットフォーム",
    "Fast Integration/Evaluation": "迅速な統合・評価",
    "Open-Source": "オープンソース",
    "The Alps Alpine Valley Development Kit provides both hardware and software to help users quickly connect, evaluate, and integrate a variety of Alps Alpine components into their current system or setup. The kit includes interface options that simplify component and device connections, while the graphical user interface allows users to instantly visualize component outputs in a clear and useful way.": "Alps Alpine Valley 開発キットは、さまざまなアルプスアルパイン製品を現在のシステムや環境へ迅速に接続、評価、統合するためのハードウェアとソフトウェアを提供します。コンポーネントおよびデバイスの接続を簡素化するインターフェースを備え、グラフィカルユーザーインターフェースによりコンポーネントの出力を分かりやすく可視化できます。",
    "This kit helps users determine whether a particular sensor, or a group of sensors, will meet their application needs while also supporting a smoother path from evaluation to integration.": "このキットは、特定のセンサーまたは複数のセンサーがアプリケーション要件を満たすかを判断し、評価から統合までの移行を円滑に進めることを支援します。",
    "View Product Page": "製品ページを見る",
    "Sensor & HMI Board Library": "センサー・HMIボードライブラリ",
    "Alps Alpine Sensor & HMI Boards - w/ Qwiic": "Alps Alpine センサー・HMIボード - Qwiic対応",
    "The Alps Alpine sensor & HMI boards, with Qwiic Connectors, provide a streamlined path to evaluation through standardized I²C connections, open-source libraries (coming soon), and supporting documentation to help make integration faster and smoother. We are continuing to develop additional sensor & HMI boards featuring Alps Alpine components to support easier integration and faster evaluation of our components and devices.": "Qwiicコネクターを備えたアルプスアルパインのセンサー・HMIボードは、標準化されたI²C接続、オープンソースライブラリ（近日公開）、関連ドキュメントにより、評価への道筋を簡素化します。アルプスアルパイン製コンポーネントを搭載したセンサー・HMIボードを継続的に開発し、より容易な統合と迅速な評価を支援します。",
    "Collaborative Platform Support": "協業プラットフォーム支援",
    "Cirque Corporation": "Cirque Corporation",
    "About Cirque": "Cirqueについて",
    "Alps Alpine Group": "アルプスアルパイングループ",
    "Capacitive Touch Collaboration": "静電容量式タッチの協業",
    "Cirque Corporation is part of the Alps Alpine Group and is known for capacitive touch technologies that support modern human-machine interface development. Through collaboration across the group, we are working to support Cirque capacitive touch modules within Alps Alpine Valley development platforms so customers can evaluate more interface options within a consistent development workflow.": "Cirque Corporationはアルプスアルパイングループの一員であり、現代的なヒューマンマシンインターフェース開発を支える静電容量式タッチ技術で知られています。グループ内の協業を通じて、Alps Alpine Valley開発プラットフォーム上でCirqueの静電容量式タッチモジュールをサポートし、一貫した開発ワークフローでより多くのインターフェースを評価できるよう取り組んでいます。",
    "Developer Resources": "開発者向けリソース",
    "Explore Cirque Development Resources": "Cirqueの開発者向けリソースを見る",
    "Access Cirque developer resources for documentation, tooling, and supporting information related to their touch modules and platform enablement.": "Cirqueのタッチモジュールおよびプラットフォーム開発に関するドキュメント、ツール、関連情報にアクセスできます。",
    "Contact Alps Alpine North America for development and product support.": "開発および製品サポートについて、アルプスアルパイン ノースアメリカへお問い合わせください。",
    "Abstract company-themed artwork for the About Us page": "会社情報ページの抽象的な企業テーマ画像",
    "Contact support illustration with communication and helpdesk elements": "コミュニケーションとヘルプデスクを表現したお問い合わせサポートのイラスト",
    "Engineering components, sensing, connectivity, and mobility solutions for North America.": "北米市場向けの電子部品、センシング、コネクティビティ、モビリティソリューション。",
    "Alps Alpine North America is part of the global Alps Alpine Group and supports a broad set of markets including automotive, consumer appliances, mobile devices, and industrial equipment.": "アルプスアルパイン ノースアメリカは、グローバルなアルプスアルパイングループの一員です。自動車、家電、モバイル機器、産業機器など、幅広い市場を支援しています。",
    "Company Direction": "企業の方向性",
    "Alps Alpine presents its broader company mission around creating value for people and society on a brighter planet, with a vision centered on shaping a future where technology extends your senses.": "アルプスアルパインは、人々と社会に価値を創造することを企業使命として掲げ、テクノロジーが人の感覚を拡張する未来を目指しています。",
    "Business Areas": "事業領域",
    "Components": "コンポーネント",
    "Sensor and Communication": "センサー・コミュニケーション",
    "Mobility": "モビリティ",
    "Emerging IoT and data-driven solutions": "IoTおよびデータ活用ソリューション",
    "North America Presence": "北米での展開",
    "The North America information page lists offices and facilities including Santa Clara, Auburn Hills, McAllen, Dublin, Redmond, and Torrance, giving the organization a broad engineering and customer-support footprint.": "北米の情報ページでは、サンタクララ、オーバーンヒルズ、マッカレン、ダブリン、レドモンド、トーランスを含む拠点を紹介しており、幅広いエンジニアリングおよびカスタマーサポート体制を示しています。",
    "Who We Are": "私たちについて",
    "Technology development backed by a larger product and systems organization.": "製品・システム組織の基盤に支えられたテクノロジー開発。",
    "Across the Alps Alpine business, the public company overview emphasizes products and services spanning touch and operation, sensing and communications, and mobility-focused systems. That larger company context is what this site is meant to support: giving customers and developers a clearer path into the tools, kits, modules, and software resources connected to those technologies.": "アルプスアルパインは、タッチ・操作、センシング・コミュニケーション、モビリティ関連システムにわたる製品とサービスを展開しています。本サイトは、その技術に関連するツール、キット、モジュール、ソフトウェアリソースへ、お客様と開発者がより明確にアクセスできるよう支援します。",
    "Rather than acting only as a repository landing page, this website is intended to be a development-facing front door for evaluating products, exploring technical examples, and finding the right starting points for integration work.": "本サイトは単なるリポジトリの入口ではなく、製品の評価、技術サンプルの探索、統合作業の適切な出発点を見つけるための開発者向け窓口です。",
    "Automotive": "自動車",
    "HMI": "HMI",
    "Sensors": "センサー",
    "Connectivity": "コネクティビティ",
    "Development Resources": "開発リソース",
    "Public development materials can include firmware and SDKs for embedded platforms, integration examples for components and evaluation kits, Swift-based and cross-platform UI tools, and protocol or communication libraries.": "公開開発資料には、組込みプラットフォーム用のファームウェアとSDK、コンポーネントおよび評価キット向けの統合サンプル、SwiftベースまたはクロスプラットフォームのUIツール、プロトコル・通信ライブラリなどが含まれます。",
    "GitHub logo": "GitHubロゴ",
    "Public AANA GitHub": "AANA公開GitHub",
    "Check out the public Alps Alpine North America GitHub organization for examples, development resources, and supporting materials that help customers explore available tools, modules, and software more effectively.": "公開されているAlps Alpine North AmericaのGitHub組織では、利用可能なツール、モジュール、ソフトウェアをより効果的に検討するためのサンプル、開発リソース、関連資料をご確認いただけます。",
    "How This Site Helps": "本サイトの役割",
    "This site gives customers and developers a central place to explore Alps Alpine development products, review supporting technical resources, and find practical starting points for evaluation, prototyping, and integration work.": "本サイトは、アルプスアルパインの開発製品の探索、技術リソースの確認、評価・試作・統合作業に向けた実用的な出発点の発見を行える、共通の窓口です。",
    "Visit North America Site": "北米サイトを見る",
    "View GitHub Organization": "GitHub組織を見る",
    "Inquiry Form": "お問い合わせフォーム",
    "Submit product questions, collaboration requests, or general support inquiries.": "製品に関するご質問、協業のご相談、一般的なサポートについてお問い合わせください。",
    "For open-source code-related issues on a public GitHub repository, please submit the issue to the corresponding repository.": "公開GitHubリポジトリ上のオープンソースコードに関する問題は、該当するリポジトリにIssueを登録してください。",
    "Alps Alpine GitHub Organization": "Alps Alpine GitHub組織",
    "For all other support requests, please fill out the contact form, and a support representative will get back to you shortly.": "その他のサポートについては、お問い合わせフォームにご記入ください。担当者より折り返しご連絡します。",
    "Support Type": "サポート種別",
    "Select support type": "サポート種別を選択",
    "Developer Support": "開発サポート",
    "Parts Inquiry": "部品に関するお問い合わせ",
    "General Questions": "一般的なご質問",
    "Warranty Support": "保証サポート",
    "Name": "お名前",
    "Email": "メールアドレス",
    "Brief Description": "概要",
    "Message": "メッセージ",
    "Your name": "お名前",
    "your.email@example.com": "メールアドレスを入力",
    "Short summary of your request": "お問い合わせ内容の概要",
    "Tell us how we can help.": "お問い合わせ内容をご記入ください。",
    "Send Inquiry": "お問い合わせを送信",
    "Getting Started": "はじめに",
    "Alps Alpine Valley Development Kit / Bundles": "Alps Alpine Valley 開発キット／バンドル",
    "Guide Directory for Kits, Boards, and Future Setup Resources.": "キット、ボード、今後のセットアップリソースのガイド一覧。",
    "Product Guides & Links": "製品ガイドとリンク",
    "Navigate to your specific product to find helpful setup guides and linked resources that can assist with getting started and continued product use.": "対象製品を選択すると、導入時および継続的な製品利用に役立つセットアップガイドと関連リソースを確認できます。",
    "Open Getting Started Guide": "導入ガイドを開く",
    "Product Page": "製品ページ",
    "Back to Products": "製品一覧に戻る",
    "Development Product": "開発製品",
    "Part Number:": "部品番号:",
    "Coming Soon for Purchase": "購入準備中",
    "Purchase on Mouser": "Mouserで購入",
    "Available for purchase in bundles": "バンドルで購入可能",
    "Helpful Documents & Links": "参考ドキュメントとリンク",
    "Learn More": "詳細を見る",
    "Bundle Options": "バンドルオプション",
    "Included in Development Bundles": "開発バンドルに含まれる製品",
    "Overview": "概要",
    "Features & Specs": "特長と仕様",
    "PC Application": "PCアプリケーション",
    "Documentation": "ドキュメント",
    "What's Included": "同梱内容",
    "Purchase Board": "ボードを購入",
    "Sections": "セクション",
    "Introduction": "はじめに",
    "Required Materials": "必要なもの",
    "Hardware Overview": "ハードウェア概要",
    "Hardware Hookup": "ハードウェア接続",
    "Software Setup & Programming": "ソフトウェアセットアップとプログラミング",
    "Example Code": "サンプルコード",
    "Troubleshooting": "トラブルシューティング",
    "Resources & Going Further": "リソースと次のステップ",
    "Setup Prep": "セットアップ準備",
    "Board Summary": "ボード概要",
    "Board Features": "ボードの機能",
    "Connections": "接続",
    "Firmware": "ファームウェア",
    "Reference": "リファレンス",
    "Support": "サポート",
    "Links": "リンク",
    "Hookup Guide Wishlist": "接続ガイドの必要品リスト",
    "To follow along with this tutorial, you will need the materials listed below. Depending on the equipment you already have, you may not need every item. Review the guide and adjust your list as needed before getting started.": "このチュートリアルを進めるには、以下の材料が必要です。すでにお持ちの機材によっては、すべての項目が必要ではない場合があります。開始前にガイドを確認し、必要に応じてリストを調整してください。",
    "The primary Alps Alpine Sensor/HMI board used throughout this hookup guide.": "この接続ガイド全体で使用する主要なAlps Alpine センサー/HMIボードです。",
    "Qwiic Cable - 300 mm (or comparable)": "Qwiicケーブル - 300 mm（または同等品）",
    "The Alps Alpine Sensor/HMI Board suite enables fast, flexible prototyping with the Alps Alpine Valley Development Board. For custom applications, the boards can also be easily integrated with a wide range of existing microcontrollers over I²C, with an easy-to-use open-source Arduino library available to simplify development.": "Alps Alpine センサー/HMIボードシリーズは、Alps Alpine Valley 開発ボードを使用して迅速かつ柔軟な試作を実現します。カスタムアプリケーション向けには、使いやすいオープンソースArduinoライブラリにより、幅広い既存マイクロコントローラーへI²C経由で簡単に統合できます。",
    "Recommended evaluation platform for quick Sensor/HMI board bring-up, interface testing, and future PEAK workflow support.": "センサー/HMIボードの迅速な立ち上げ、インターフェーステスト、将来のPEAKワークフロー対応に推奨される評価プラットフォームです。",
    "Since the Sensor/HMI Board only requires I²C communication, it can be integrated with a wide range of development platforms. The Arduino UNO R4 WiFi is one option for building a custom solution with the Alps Alpine Arduino library, but other Arduino-compatible boards can also be used with a built-in Qwiic connector or by breaking out the Qwiic connection to standard I²C pins.": "センサー/HMIボードはI²C通信のみを必要とするため、幅広い開発プラットフォームに統合できます。Arduino UNO R4 WiFiはAlps Alpine Arduinoライブラリを使用したカスタムソリューションの一例です。Qwiicコネクターを内蔵した他のArduino互換ボード、またはQwiic接続を標準I²Cピンへ引き出したボードも使用できます。",
    "Suggested Reading": "参考情報",
    "If you are not already familiar with the Qwiic ecosystem, we recommend reviewing the overview before moving into board hookup and software setup.": "Qwiicエコシステムにまだ慣れていない場合は、ボード接続とソフトウェアセットアップへ進む前に概要を確認することをおすすめします。",
    "Qwiic Connect System": "Qwiic Connect System",
    "Alps Alpine Valley Development Board": "Alps Alpine Valley 開発ボード",
    "Existing MCU Platform": "既存MCUプラットフォーム",
    "OR": "または",
    "Pins (SWD Programming)": "ピン（SWDプログラミング）",
    "Qwiic Connectors": "Qwiicコネクター",
    "I2C Jumpers": "I2Cジャンパー",
    "I2C Address Pads": "I2Cアドレスパッド",
    "Power LED": "電源LED",
    "Board Dimensions": "ボード寸法",
    "This board is built around its primary Alps Alpine component and includes supporting features that are important during setup and development. The sections below identify the key board elements, connections, and configuration points to be aware of before bringing the board into your project.": "このボードは主要なAlps Alpineコンポーネントを中心に構成され、セットアップおよび開発時に重要となる補助機能を搭載しています。以下のセクションでは、プロジェクトへ導入する前に確認すべき主要なボード要素、接続、および設定ポイントを説明します。",
    "These pins provide Serial Wire Debug (SWD) access for advanced users who need to reflash or modify the firmware running on the board's onboard STM32 microcontroller. They are not required for normal Qwiic operation.": "これらのピンは、ボード搭載STM32マイクロコントローラーで動作するファームウェアの書き換えや変更が必要な上級ユーザー向けに、Serial Wire Debug（SWD）アクセスを提供します。通常のQwiic動作には必要ありません。",
    "3.3 V power reference for the programming connection.": "プログラミング接続用の3.3V電源基準です。",
    "Common ground reference.": "共通グランド基準です。",
    "Serial Wire Debug clock signal.": "Serial Wire Debugクロック信号です。",
    "Serial Wire Debug data signal.": "Serial Wire Debugデータ信号です。",
    "Microcontroller reset signal.": "マイクロコントローラーのリセット信号です。",
    "The 3V3 pin is not regulated. Use only a 3.3 V supply; applying a different voltage may damage onboard components. Reflashing or modifying the preinstalled firmware is an advanced operation performed at your own risk and may prevent the board from working with prebuilt tools or demo applications until compatible firmware is restored.": "3V3ピンは安定化されていません。3.3V電源のみを使用してください。異なる電圧を加えると、搭載コンポーネントが損傷するおそれがあります。プリインストールされたファームウェアの書き換えや変更は、自己責任で行う上級者向けの操作です。互換ファームウェアを復元するまで、事前に用意されたツールやデモアプリケーションでボードが動作しなくなる場合があります。",
    "Each board includes two standard Qwiic connectors that provide power and I2C connectivity. Both connectors share the same bus, allowing compatible Qwiic devices to be daisy chained together.": "各ボードには、電源とI2C接続を提供する標準Qwiicコネクターが2つ搭載されています。両方のコネクターは同じバスを共有しているため、互換性のあるQwiicデバイスをデイジーチェーン接続できます。",
    "The two cuttable traces control the board's internal I2C pull-up resistors. By default, each outer pad is bridged to its center pad, enabling pull-ups on the SDA and SCL lines. Cutting the copper trace between an outer pad and its center pad removes the pull-up for that respective I2C line.": "2つのカット可能なパターンは、ボード内部のI2Cプルアップ抵抗を制御します。デフォルトでは各外側パッドが中央パッドに接続され、SDAおよびSCLラインのプルアップが有効です。外側パッドと中央パッドの間の銅箔パターンをカットすると、対応するI2Cラインのプルアップが無効になります。",
    "Each board supports four assigned I2C addresses, selected with the two solder-jumper pads labeled ADDR1 and ADDR0. The default address is selected out of the box with both pads open. Soldering a pad sets its corresponding binary value to 1, allowing multiple identical boards to share one bus when each uses a different address selection.": "各ボードは4つの割り当て済みI2Cアドレスに対応しており、ADDR1とADDR0と表示された2つのはんだジャンパーパッドで選択します。出荷時は両方のパッドがオープンで、デフォルトアドレスが選択されています。パッドをはんだ付けすると対応するバイナリ値が1になり、異なるアドレスを選択することで複数の同一ボードを1つのバスで使用できます。",
    "Each board includes a red power-indicator LED that illuminates when the 3.3 V rail is powered. Use it as a quick confirmation that the board is receiving power before continuing with I2C communication or software setup.": "各ボードには、3.3Vレールに電源が供給されると点灯する赤色の電源表示LEDが搭載されています。I2C通信またはソフトウェアセットアップを続ける前に、ボードが給電されていることを素早く確認できます。",
    "Default": "デフォルト",
    "Alternate 1": "代替1",
    "Alternate 2": "代替2",
    "Alternate 3": "代替3",
    "Address Selection": "アドレス選択",
    "Alps Alpine Valley Board Hookup": "Alps Alpine Valleyボード接続",
    "Custom Solution Hookup": "カスタムソリューション接続",
    "Choose the hookup path that best fits your development workflow. The Alps Alpine Valley Development Kit provides a streamlined platform for evaluating Sensor/HMI boards, while a custom solution lets you connect the board to your own I2C-capable microcontroller and system architecture.": "開発ワークフローに最適な接続方法を選択してください。Alps Alpine Valley 開発キットはセンサー/HMIボードを評価するための効率的なプラットフォームを提供し、カスタムソリューションではI2C対応マイクロコントローラーおよび独自のシステム構成にボードを接続できます。",
    "Use this block to describe the recommended hookup path when pairing the Sensor/HMI board with the Alps Alpine Valley Development Kit. This is a good place for setup notes, connection order, and any validation steps that should happen before moving into software setup.": "このブロックでは、センサー/HMIボードをAlps Alpine Valley 開発キットと組み合わせる際の推奨接続方法を説明します。セットアップに関する注意、接続順序、ソフトウェアセットアップへ進む前に実施すべき検証手順を記載します。",
    "Use this block to describe the alternative hookup path for a custom controller or embedded design. This is the right place for notes about external I2C hosts, logic-level compatibility, power-supply expectations, and any differences compared with the Alps Alpine Valley Development Kit flow.": "このブロックでは、カスタムコントローラーまたは組込み設計向けの代替接続方法を説明します。外部I2Cホスト、ロジックレベルの互換性、電源要件、Alps Alpine Valley 開発キットの手順との差異に関する注意を記載します。",
    "Note:": "注記:",
    "This code/library has been written and tested on Arduino IDE version 2.3.10.": "このコード／ライブラリはArduino IDE バージョン2.3.10で作成・テストされています。",
    "If this is your first time using Arduino, please review our tutorial on": "Arduinoを初めて使用する場合は、以下のチュートリアルをご確認ください：",
    "installing the Arduino IDE": "Arduino IDEのインストール",
    ". If you have not previously installed an Arduino library, please check out our": "。Arduinoライブラリをこれまでにインストールしたことがない場合は、以下もご確認ください：",
    "installation guide": "インストールガイド",
    "Check GitHub Repository": "GitHubリポジトリを見る",
    "Arduino Library Functions": "Arduinoライブラリ関数",
    "Function": "関数",
    "Description": "説明",
    "Component Calibration": "コンポーネントのキャリブレーション",
    "If you wish to use or learn the I2C message formats directly, you can follow the document below.": "I2Cメッセージ形式を直接使用または確認する場合は、以下のドキュメントをご覧ください。",
    "View I2C Message Format Interface Document": "I2Cメッセージ形式インターフェースドキュメントを見る",
    "Copy Code": "コードをコピー",
    "Need Support:": "サポートが必要な場合:",
    "If you need technical support, additional information, or something is not working as expected, please head to the": "技術サポートや追加情報が必要な場合、または期待どおりに動作しない場合は、",
    "contact page": "お問い合わせページ",
    "and submit a support request.": "からサポートリクエストを送信してください。",
    "If bugs or issues are found in open-source repository resources, please submit an issue on the corresponding": "オープンソースリポジトリのリソースで不具合や問題が見つかった場合は、次のリンクから該当するリポジトリにIssueを投稿してください：",
    "GitHub repository": "GitHubリポジトリ",
    ".": "。",
    "Available": "利用可能",
    "Coming Soon": "近日公開",
    "Product Overview": "製品概要",
    "Getting Started / Setup Guide": "導入・セットアップガイド",
    "Product Document": "製品ドキュメント",
    "Download the Alps Alpine Valley Development Kit getting-started and setup guide.": "Alps Alpine Valley開発キットの導入・セットアップガイドをダウンロードします。",
    "Alps Alpine Valley Development Kit getting-started and setup guide": "Alps Alpine Valley開発キット導入・セットアップガイド",
    "Schematic": "回路図",
    "3D-Printed Knob STL": "3Dプリント用ノブSTL",
    "3D-Printed Rotary Knob STL": "3Dプリント用ロータリーノブSTL",
    "3D-Printed Board Table Attachment STL": "3Dプリント用ボードテーブルアタッチメントSTL",
    "3D-Printed Table Button STL": "3Dプリント用テーブルボタンSTL",
    "3D Print File": "3Dプリントファイル",
    "Download the STL file for the ThumbPointer™ knob accessory.": "ThumbPointer™ノブアクセサリー用のSTLファイルをダウンロードします。",
    "Download the STL file for the resistive position sensor rotary knob accessory.": "抵抗式ポジションセンサー用ロータリーノブアクセサリーのSTLファイルをダウンロードします。",
    "Download the STL file for the 3D-printed board table attachment.": "3Dプリント用ボードテーブルアタッチメントのSTLファイルをダウンロードします。",
    "Download the STL file for the 3D-printed table button.": "3Dプリント用テーブルボタンのSTLファイルをダウンロードします。",
    "KiCad Files": "KiCadファイル",
    "Board Files (ZIP)": "ボードファイル（ZIP）",
    "KiCad PCB": "KiCad PCB",
    "Download the open-source KiCad PCB design release, including schematic, manufacturing, mechanical, and viewable files.": "回路図、製造用データ、機械データ、閲覧用ファイルを含むオープンソースのKiCad PCB設計リリースをダウンロードします。",
    "Board design files will be provided in a future release.": "ボード設計ファイルは今後のリリースで提供予定です。",
    "A board-dimensions drawing will be added when the image is available.": "ボード寸法図は画像の準備ができ次第追加されます。",
    "View board specifications, supported component details, and purchasing information.": "ボード仕様、対応コンポーネントの詳細、購入情報を確認できます。",
    "View board specifications, component variants, and purchasing information.": "ボード仕様、コンポーネントのバリエーション、購入情報を確認できます。",
    "Browse the Alps Alpine public repositories for Arduino libraries and example projects.": "Arduinoライブラリおよびサンプルプロジェクトについて、Alps Alpineの公開リポジトリをご覧ください。",
    "Page not found.": "ページが見つかりません。",
    "The requested page could not be found. Use the navigation above to return to the main site sections.": "指定されたページは見つかりませんでした。上部のナビゲーションから主要なサイトセクションへ戻ってください。",
    "Dual Switching Magnetic Sensor Board (Qwiic)": "デュアルスイッチ磁気センサーボード（Qwiic）",
    "ThumbPointer™ HMI Board (Qwiic)": "ThumbPointer™ HMIボード（Qwiic）",
    "Force Sensor Board (Qwiic)": "荷重センサーボード（Qwiic）",
    "Resistive Position Sensor Board (Qwiic)": "抵抗式ポジションセンサーボード（Qwiic）",
    "Resistive Position Sensor Board (Qwiic) - (RDC9 & RD6 Variants)": "抵抗式ポジションセンサーボード（Qwiic）-（RDC9・RD6バリエーション）",
    "Sensor Development Kit": "センサー開発キット",
    "HMI Development Kit": "HMI開発キット",
    "Development Kit": "開発キット",
    "Component Development Board (Qwiic)": "コンポーネント開発ボード（Qwiic）",
    "COMPONENT DEVELOPMENT BOARD (Qwiic)": "コンポーネント開発ボード（Qwiic）",
    "Sensor board for detecting different magnetic poles by utilizing Alps Alpine's HGDEDM013A component.": "アルプスアルパインのHGDEDM013Aを使用し、異なる磁極を検出するためのセンサーボードです。",
    "ThumbPointer™ HMI board using the Alps Alpine RKJXV122400R to provide (x,y) pointer coordinates and integrated button press state.": "アルプスアルパインRKJXV122400Rを使用し、（X、Y）ポインター座標と統合されたボタン押下状態を提供するThumbPointer™ HMIボードです。",
    "Sensor board using the Alps Alpine HSFPAR304A force sensor to provide load-detection values across a 0 to 13N force range.": "アルプスアルパインHSFPAR304A荷重センサーを使用し、0～13Nの荷重範囲で検出値を提供するセンサーボードです。",
    "Sensor board containing either the Alps Alpine RDC9010007 (Variant RDC9) or the Alps Alpine RD6R1A0008 (Variant RD6) resistive position sensor to read out value for determining an angle value.": "アルプスアルパインRDC9010007（RDC9バリエーション）またはRD6R1A0008（RD6バリエーション）の抵抗式ポジションセンサーを搭載し、角度の算出に用いる値を読み出すセンサーボードです。",
    "Capacitive-touch HMI board with a touch slider, four touch buttons, and a touch trackpad for X/Y position and touch-state data. Includes Qwiic-style and ribbon-cable connectors with I2C communication.": "タッチスライダー、4つのタッチボタン、X/Y位置およびタッチ状態データ用のタッチトラックパッドを備えた静電容量式タッチHMIボードです。I2C通信対応のQwiicスタイルおよびリボンケーブル用コネクターを搭載しています。",
    "Square capacitive touchpad module that reports X/Y position data over I2C. A ribbon-cable connector supports integration into custom development platforms.": "I2C経由でX/Y位置データを出力する正方形の静電容量式タッチパッドモジュールです。リボンケーブルコネクターにより、カスタム開発プラットフォームへ統合できます。",
    "Circular capacitive touchpad module that reports X/Y position data over I2C. Its ribbon-cable connector supports compact touch-interface integration.": "I2C経由でX/Y位置データを出力する円形の静電容量式タッチパッドモジュールです。リボンケーブルコネクターにより、コンパクトなタッチインターフェースへ統合できます。",
    "The Alps Alpine Valley Development Kit is a modular evaluation/development platform for quickly connecting, configuring, and testing Alps Alpine sensor and HMI technologies. Paired with provided tools and resources, it enables real-time data visualization and faster prototyping.": "Alps Alpine Valley 開発キットは、アルプスアルパインのセンサーおよびHMI技術を迅速に接続、設定、テストするためのモジュール型評価・開発プラットフォームです。提供されるツールとリソースを組み合わせることで、リアルタイムデータの可視化と迅速な試作を実現します。",
    "Sensor development board, featuring Qwiic-style interface, built around the Alps Alpine HGDEDM013A dual switching magnetic sensor for compact magnetic state and pole-detection applications.": "Qwiicスタイルのインターフェースを備え、コンパクトな磁気状態・磁極検出アプリケーション向けのアルプスアルパインHGDEDM013Aデュアルスイッチ磁気センサーを中心に構成された開発ボードです。",
    "Force-sensing development board, featuring Qwiic-style interface, built around Alps Alpine's HSFPAR304A for analog load detection (provided over I²C interface) across a wider 0 to 13N force range.": "Qwiicスタイルのインターフェースを備え、0～13Nの広い荷重範囲でアナログ荷重検出（I²Cインターフェース経由で提供）を行うアルプスアルパインHSFPAR304Aを中心に構成された荷重検出開発ボードです。",
    "Rotary position-sensing development board, featuring Qwiic-style interface, built around using either the Alps Alpine RDC9010007 (Variant RDC9) or the Alps Alpine RD6R1A0008 (Variant RD6) for angular sensing and position feedback.": "Qwiicスタイルのインターフェースを備え、角度検出および位置フィードバック向けにアルプスアルパインRDC9010007（RDC9バリエーション）またはRD6R1A0008（RD6バリエーション）を使用する回転位置検出開発ボードです。",
    "HMI development board, featuring Qwiic-style interface, built using the Alps Alpine RKJXV122400R ThumbPointer™ to deliver X/Y directional input and center-push button interaction.": "Qwiicスタイルのインターフェースを備え、アルプスアルパインRKJXV122400R ThumbPointer™を使用してX/Y方向入力とセンタープッシュボタン操作を提供するHMI開発ボードです。",
    "A bundled development package for exploring Alps Alpine magnetic, force, and Cirque capacitive sensing technology. Includes the Alps Alpine Valley Development Board, Magnetic Sensor, Force Sensor, Cirque Capacitive Sensor, & accessories.": "アルプスアルパインの磁気・荷重センシング技術とCirqueの静電容量式センシング技術を試すための開発パッケージです。Alps Alpine Valley開発ボード、磁気センサー、荷重センサー、Cirque静電容量式センサー、アクセサリーが含まれます。",
    "A bundled evaluation package for prototyping physical controls, position-sensing interfaces, and haptic feedback with Alps Alpine Sensor/HMI Boards. Includes the Alps Alpine Valley Development Board, 2 variants of Resistive Position Sensors, ThumbPointer™, Haptic Reactor, & accessories.": "アルプスアルパインのセンサー/HMIボードを用いて、物理的な操作系、位置検出インターフェース、触覚フィードバックを試作するためのバンドル評価パッケージです。Alps Alpine Valley開発ボード、抵抗式ポジションセンサーの2種類、ThumbPointer™、ハプティックリアクター、アクセサリーが含まれます。",
    "This guide walks through connecting the Dual Switching Magnetic Sensor Board, confirming I2C communication, and running a first pole-detection example. Use it as a starting point for evaluating the board and integrating it into a Qwiic-based prototype.": "このガイドでは、デュアルスイッチ磁気センサーボードの接続、I2C通信の確認、最初の磁極検出サンプルの実行について説明します。ボードの評価とQwiicベースの試作機への統合を始める際にご利用ください。",
    "This guide walks through connecting the Force Sensor Board, confirming I2C communication, and running a first measurement example. Use it as a starting point for evaluating force input and integrating the board into a Qwiic-based prototype.": "このガイドでは、荷重センサーボードの接続、I2C通信の確認、最初の測定サンプルの実行について説明します。荷重入力の評価とQwiicベースの試作機への統合を始める際にご利用ください。",
    "This guide walks through connecting the Resistive Position Sensor Board, confirming I2C communication, and running a first position-readout example. Use it as a starting point for evaluating position sensing in a Qwiic-based prototype.": "このガイドでは、抵抗式ポジションセンサーボードの接続、I2C通信の確認、最初の位置読み出しサンプルの実行について説明します。Qwiicベースの試作機で位置検出を評価する際にご利用ください。",
    "This guide walks through connecting the ThumbPointer HMI Board, confirming I2C communication, and running a first input example. Use it as a starting point for evaluating directional and button input in a Qwiic-based prototype.": "このガイドでは、ThumbPointer HMIボードの接続、I2C通信の確認、最初の入力サンプルの実行について説明します。Qwiicベースの試作機で方向入力とボタン入力を評価する際にご利用ください。",
    "This guide walks through preparing the Alps Alpine Valley Development Kit for development, including hardware connection, software setup, and first-use validation. Use it as the foundation for evaluating and integrating supported Alps Alpine development products.": "このガイドでは、ハードウェア接続、ソフトウェア設定、初回動作確認を含む、Alps Alpine Valley 開発キットの開発準備について説明します。対応するアルプスアルパイン開発製品の評価と統合の基盤としてご利用ください。"
  };

  Object.assign(japanese, {
    "← Back to Products": "← 製品一覧に戻る",
    "← Back to Alps Alpine Valley Development Kit": "← Alps Alpine Valley 開発キットに戻る",
    "3D Model": "3Dモデル",
    "Loading interactive 3D model…": "インタラクティブな3Dモデルを読み込み中…",
    "Features & Specifications": "特長と仕様",
    "Key Features": "主な特長",
    "Specifications": "仕様",
    "Setup Page": "セットアップページ",
    "Alps Alpine Component Page": "Alps Alpine コンポーネントページ",
    "Alps Alpine RDC9010007 Component Page": "Alps Alpine RDC9010007 コンポーネントページ",
    "Alps Alpine RD6R1A0008 Component Page": "Alps Alpine RD6R1A0008 コンポーネントページ",
    "Example Code & Libraries": "サンプルコードとライブラリ",
    "Hookup & Setup Guide": "接続・セットアップガイド",
    "Download PC Application": "PCアプリケーションをダウンロード",
    "This module is intended to fit into a Qwiic-style development flow with simplified wiring and fast prototyping around the module electronics.": "このモジュールは、配線を簡素化し、モジュールを使った迅速な試作ができるQwiicスタイルの開発フローに対応しています。",
    "Hookup and Setup Guide page intended to provide product-specific getting-started instructions, connection details, example workflows, and links to supporting resources.": "製品ごとの導入手順、接続方法、使用例、関連リソースへのリンクを掲載した接続・セットアップガイドです。",
    "Repository with example code & libraries to aid in quick development with the Alps Alpine Sensor/HMI board series.": "Alps Alpine センサー/HMIボードシリーズを使った開発に役立つサンプルコードとライブラリのリポジトリです。",
    "The Alps Alpine Valley Development Kit is included in both bundle options, giving you a common platform for connecting, evaluating, and expanding your sensor or HMI prototype.": "Alps Alpine Valley 開発キットは両方のバンドルに含まれ、センサーやHMIの試作機を接続、評価、拡張するための共通プラットフォームになります。",
    "Includes magnetic and force sensor boards, Cirque Yeti 2, accessories, and the Alps Alpine Valley Development Kit.": "磁気・荷重センサーボード、Cirque Yeti 2、アクセサリー、Alps Alpine Valley 開発キットが含まれます。",
    "Includes two resistive position variants, ThumbPointer, Haptic Reactor, accessories, and the Alps Alpine Valley Development Kit.": "抵抗式ポジションセンサー2種類、ThumbPointer、ハプティックリアクター、アクセサリー、Alps Alpine Valley 開発キットが含まれます。",
    "The Alps Alpine Valley Development Kit is a modular evaluation and prototyping platform designed to simplify the testing of Alps Alpine sensor and human-machine interface technologies. By combining a flexible I/O development board with public tools and open-source resources, Valley enables engineers to quickly connect compatible devices, configure operating parameters, and visualize live sensor data through an intuitive graphical interface.": "Alps Alpine Valley 開発キットは、Alps Alpine のセンサーおよびHMI技術の評価を容易にするモジュール式の評価・試作プラットフォームです。柔軟なI/O開発ボード、公開ツール、オープンソースのリソースを組み合わせ、対応機器の接続、動作設定、センサーデータのリアルタイム表示を行えます。",
    "Valley supports a wide range of technologies, including position, magnetic, force, joystick, capacitive-touch, proximity, and haptic solutions. Multiple Qwiic I²C connections make it easy to connect and chain compatible sensor boards, while additional I²C and GPIO connections provide flexibility for evaluating different hardware configurations. The board also includes configurable buttons and LEDs, dual haptic drivers, and USB and Wireless Communication (Coming Soon) capabilities.": "Valleyは位置、磁気、荷重、ジョイスティック、静電容量式タッチ、近接、ハプティクスなど幅広い技術に対応します。複数のQwiic I²C接続で対応センサーボードを接続・連結でき、追加のI²CとGPIO接続によって構成の自由度が広がります。設定可能なボタンとLED、2系統のハプティックドライバー、USBおよび無線通信（近日対応予定）も備えています。",
    "Modular evaluation platform for Alps Alpine sensor and HMI technologies": "Alps Alpine のセンサー・HMI技術向けモジュール式評価プラットフォーム",
    "Live data visualization and device configuration using the PEAK PC application": "PEAK PCアプリによるデータのリアルタイム表示と機器設定",
    "Two chainable Qwiic I²C host connections": "連結可能なQwiic I²Cホスト接続を2系統搭載",
    "I²C and GPIO connectivity": "I²CおよびGPIO接続に対応",
    "Two configurable buttons and two configurable LEDs": "設定可能なボタン2個とLED2個",
    "Dual haptic drivers for tactile-feedback development": "触覚フィードバック開発向けの2系統のハプティックドライバー",
    "USB and Wireless Communication (Coming Soon) host communication": "USBおよび無線通信（近日対応予定）によるホスト接続",
    "Support for evaluating multiple sensors within a single system": "単一システムで複数センサーを評価可能",
    "Product Type": "製品タイプ",
    "Modular sensor and HMI evaluation platform": "モジュール式センサー・HMI評価プラットフォーム",
    "Sensor Connectivity": "センサー接続",
    "2 Qwiic I2C ports, 1 Cirque Module port, and 7+ configurable GPIO connections": "Qwiic I2Cポート2系統、Cirqueモジュールポート1系統、設定可能なGPIO接続7系統以上",
    "Host Connectivity": "ホスト接続",
    "USB and Wireless Communication (Coming Soon)": "USBおよび無線通信（近日対応予定）",
    "Onboard Controls": "ボード上の操作部",
    "2 configurable buttons and 2 configurable LEDs": "設定可能なボタン2個とLED2個",
    "Haptic Support": "ハプティック対応",
    "Dual haptic drivers": "2系統のハプティックドライバー",
    "Software Support": "ソフトウェア対応",
    "Companion PC Developer application for Windows": "Windows向け開発用PCアプリケーション",
    "Peak Development Suite - PC Application": "Peak Development Suite - PCアプリケーション",
    "The Peak Development Suite - PC Application is the desktop companion for the Alps Alpine Valley - Development Kit. It is intended to simplify development kit setup, device communication, live data visualization, and future configuration workflows through a single PC-based interface.": "Peak Development Suite PCアプリケーションは、Alps Alpine Valley 開発キット用のデスクトップアプリです。キットのセットアップ、機器との通信、データのリアルタイム表示、今後の設定作業を一つのPC画面から行えるようにします。",
    "Shared development platform for connecting, configuring, and evaluating the included modules.": "同梱モジュールの接続、設定、評価に使用する共通の開発プラットフォームです。",
    "Magnetic pole-detection board built around the HGDEDM013A component.": "HGDEDM013Aを搭載した磁極検出ボードです。",
    "Force-sensing board built around the HSFPAR304A component for load-detection evaluation.": "HSFPAR304Aを搭載し、荷重検出を評価するボードです。",
    "Capacitive-touch module with a slider, four buttons, and an X/Y touch trackpad.": "スライダー、4つのボタン、X/Yタッチトラックパッドを備えた静電容量式タッチモジュールです。",
    "Angular position-sensing board populated with the RDC9010007 component.": "RDC9010007を搭載した角度位置検出ボードです。",
    "Angular position-sensing board populated with the RD6R1A0008 component.": "RD6R1A0008を搭載した角度位置検出ボードです。",
    "Two-axis ThumbPointer control with integrated push switch and I2C interface.": "プッシュスイッチとI2Cインターフェースを内蔵した2軸ThumbPointerコントロールです。",
    "Heavy type AFR-series haptic reactor for high-force tactile feedback evaluation.": "強い触覚フィードバックを評価するためのAFRシリーズ重荷重型ハプティックリアクターです。",
    "Qwiic cables, power supply, and other accessories needed to connect and evaluate the bundle.": "バンドルの接続と評価に必要なQwiicケーブル、電源、その他のアクセサリーです。",
    "Accessories": "アクセサリー",
    "Alps Alpine Haptic Reactor (Heavy type)": "Alps Alpine ハプティックリアクター（重荷重型）",
    "Resistive Position Sensor Board (RDC9 Variant)": "抵抗式ポジションセンサーボード（RDC9バリエーション）",
    "Resistive Position Sensor Board (RD6 Variant)": "抵抗式ポジションセンサーボード（RD6バリエーション）"
  });

  Object.assign(japanese, {
    "3D": "3D",
    "Alps Alpine": "Alps Alpine",
    "Alps Alpine Valley Development Kit": "Alps Alpine Valley 開発キット",
    "Cirque Yeti 2 (Qwiic)": "Cirque Yeti 2（Qwiic）",
    "Sensing element": "検出素子",
    "Board Supply voltage": "ボード電源電圧",
    "Component Supply voltage": "部品電源電圧",
    "Sensor size": "センサー寸法",
    "Temperature range": "動作温度範囲",
    "Operating life": "動作寿命",
    "Linearity": "直線性",
    "Total resistance": "全抵抗値",
    "Interface": "インターフェース",
    "The Alps Alpine Dual Switching Magnetic Sensor Board (Qwiic) is a packaged board, featuring the Qwiic-style interface, built around the HGDEDM013A component to allow for quick and rapid prototyping.": "Alps Alpine デュアルスイッチング磁気センサーボード（Qwiic）は、HGDEDM013Aを搭載し、Qwiicスタイルのインターフェースで迅速に試作できるボードです。",
    "The HGDEDM013A as a switching-output magnetic sensor with dual polarity and dual output behavior, which makes it a strong fit for compact pole-detection and magnetic-state sensing designs.": "HGDEDM013Aは、両極性・2出力のスイッチング型磁気センサーです。小型の磁極検出や磁気状態の検知に適しています。",
    "Built around the HGDEDM013A switching-output magnetic sensor.": "HGDEDM013Aスイッチング型磁気センサーを搭載。",
    "Dual polarity / dual output sensing concept for distinguishing magnetic pole conditions.": "両極性・2出力で磁極の状態を識別。",
    "HGDEDM013A magnetic sensor": "HGDEDM013A磁気センサー",
    "Dual polarity / dual output": "両極性／2出力",
    "Operating magnetic field": "動作磁界",
    "Typ. 1.3 mT": "標準 1.3 mT",
    "1.6 V to 3.6 V (Typ. 1.8 V)": "1.6～3.6 V（標準 1.8 V）",
    "Component Supply current": "部品消費電流",
    "Typ. 3 μA, 5 μA max.": "標準 3 μA、最大 5 μA",
    "Official overview and outline specifications for the HGDEDM013A magnetic sensor.": "HGDEDM013A磁気センサーの公式概要と主要仕様です。",
    "Schematic documentation of for the Alps Alpine Dual Switching Magnetic Sensor Board (Qwiic).": "Alps Alpine デュアルスイッチング磁気センサーボード（Qwiic）の回路図です。",
    "The Alps Alpine Force Sensor Board (Qwiic) is a packaged board, featuring the Qwiic-style interface, built around the HSFPAR304A component to allow for quick and rapid prototyping.": "Alps Alpine 荷重センサーボード（Qwiic）は、HSFPAR304Aを搭載し、Qwiicスタイルのインターフェースで迅速に試作できるボードです。",
    "The HSFPAR304A is a SMD-unit type analog load-detection force sensor with a 0 to 20 N force range, 1.5 to 6 V supply range, and a 200 N max load rating.": "HSFPAR304Aは表面実装型のアナログ荷重検出センサーで、荷重範囲は0～20 N、電源電圧は1.5～6 V、最大荷重定格は200 Nです。",
    "Built around the HSFPAR304A force sensor.": "HSFPAR304A荷重センサーを搭載。",
    "SMD-unit type force sensor with a 4.20 × 3.60 × 2.69 mm package.": "4.20 × 3.60 × 2.69 mmの表面実装型荷重センサー。",
    "On-board differential instrumentation amplifier for amplifying the force sensor output.": "荷重センサーの出力を増幅する差動計装アンプを搭載。",
    "0 to 13 N force range with 2.3 mV/V/N sensitivity (Component Max Force Range 0-20N).": "0～13 Nの荷重範囲、2.3 mV/V/Nの感度（部品自体の最大荷重範囲は0～20 N）。",
    "200 N max load rating for higher overload tolerance.": "最大荷重定格200 Nで過負荷に対応。",
    "High durability rated for 1,000,000 cycles.": "100万回の動作寿命を持つ高耐久設計。",
    "HSFPAR304A force sensor": "HSFPAR304A荷重センサー",
    "Load detection": "荷重検出",
    "Force range": "荷重範囲",
    "Component Force range": "部品の荷重範囲",
    "Max load rating": "最大荷重定格",
    "Sensitivity": "感度",
    "6% FS": "6% FS",
    "Operating temperature range": "動作温度範囲",
    "Official overview and outline specifications for the HSFPAR304A force sensor.": "HSFPAR304A荷重センサーの公式概要と主要仕様です。",
    "Schematic documentation of for the Alps Alpine Force Sensor Board (Qwiic).": "Alps Alpine 荷重センサーボード（Qwiic）の回路図です。"
  });

  Object.assign(japanese, {
    "The Alps Alpine Resistive Position Sensor Board (Qwiic) is a packaged board, featuring the Qwiic-style interface, built around either the RDC9010007 or RD6R1A0008 component to allow for quick and rapid prototyping.": "Alps Alpine 抵抗式ポジションセンサーボード（Qwiic）は、RDC9010007またはRD6R1A0008を搭載し、Qwiicスタイルのインターフェースで迅速に試作できるボードです。",
    "The RDC9010007 (populated on Variant RDC9) supports compact long-life rotary sensing, while the RD6R1A0008 (populated on Variant RD6) supports a connector-type rotary sensor option with a wider effective electrical range.": "RDC9バリエーションに搭載されるRDC9010007は小型で長寿命の回転位置検出に対応し、RD6バリエーションに搭載されるRD6R1A0008は有効電気角度が広いコネクタータイプの回転センサーです。",
    "-*Only one resistive position sensor variant is populated on a board at a time.": "※ 1枚のボードに実装される抵抗式ポジションセンサーは、いずれか1種類のみです。",
    "RDC9010007 (RDC9) Variant": "RDC9010007（RDC9）バリエーション",
    "RD6R1A0008 (RD6) Variant": "RD6R1A0008（RD6）バリエーション",
    "Compact rotary sensor option for long-life angular sensing on the U2 footprint.": "U2フットプリントに搭載する、長寿命の角度検出向け小型回転センサーです。",
    "Uses the Alps Alpine RDC9010007 compact rotary position sensor.": "Alps Alpine RDC9010007小型回転位置センサーを使用。",
    "10kΩ total resistance with a 260° effective electrical range.": "全抵抗値10 kΩ、有効電気角度260°。",
    "±3% linearity across a 244° linearity guarantee range.": "直線性保証角度244°において直線性±3%。",
    "Long-life design rated for 10,000,000 cycles.": "1,000万回の動作寿命を持つ長寿命設計。",
    "Automotive-oriented RDC90 sensor family for positioning applications.": "位置検出用途向けの車載用RDC90センサーシリーズ。",
    "Connector-type rotary sensor option for the U3 footprint with a wider effective electrical range.": "U3フットプリントに搭載する、有効電気角度の広いコネクタータイプの回転センサーです。",
    "Uses the Alps Alpine RD6R1A0008 Rotary Type RD6R1A Series sensor.": "Alps Alpine RD6R1A0008回転型RD6R1Aシリーズセンサーを使用。",
    "Connector-type mounting style with φ3.53 hollow shaft variation.": "φ3.53の中空軸タイプを備えたコネクター式実装。",
    "3.8kΩ total resistance with a 320° effective electrical range.": "全抵抗値3.8 kΩ、有効電気角度320°。",
    "±2% linearity across a 310° linearity guarantee range.": "直線性保証角度310°において直線性±2%。",
    "Automotive standard product with 500,000-cycle operating life.": "50万回の動作寿命を持つ車載標準品。",
    "Component position": "部品の実装位置",
    "Effective electrical range": "有効電気角度",
    "Linearity guarantee range": "直線性保証角度",
    "Board supply voltage": "ボード電源電圧",
    "Rated voltage": "定格電圧",
    "Mounting method": "実装方法",
    "Connector type": "コネクタータイプ",
    "Hollow shaft variation": "中空軸タイプ",
    "Rotational torque": "回転トルク",
    "Dimensions": "寸法",
    "Official overview and outline specifications for the RDC9010007 resistive position sensor.": "RDC9010007抵抗式ポジションセンサーの公式概要と主要仕様です。",
    "Official overview and outline specifications for the RD6R1A0008 resistive position sensor.": "RD6R1A0008抵抗式ポジションセンサーの公式概要と主要仕様です。",
    "Schematic documentation of for the Alps Alpine Resistive Position Sensor Board (Qwiic).": "Alps Alpine 抵抗式ポジションセンサーボード（Qwiic）の回路図です。",
    "Purchase XY00057A01 (RDC9) Variant (Available Soon)": "XY00057A01（RDC9）バリエーションを購入（近日発売）",
    "Purchase XY00056A01 (RD6) Variant (Available Soon)": "XY00056A01（RD6）バリエーションを購入（近日発売）",
    "The Alps Alpine ThumbPointer™ HMI Board (Qwiic) is a packaged board, featuring the Qwiic-style interface, built around the RKJXV122400R component to allow for quick and rapid prototyping.": "Alps Alpine ThumbPointer™ HMIボード（Qwiic）は、RKJXV122400Rを搭載し、Qwiicスタイルのインターフェースで迅速に試作できるボードです。",
    "The RKJXV122400R is a single-shaft thumb controller with analog directional response and a center push action, making it well suited for menu control, navigation input, and compact user interfaces.": "RKJXV122400Rは、アナログ方向入力と中央プッシュ操作を備えた単軸サムコントローラーです。メニュー操作、ナビゲーション入力、小型ユーザーインターフェースに適しています。",
    "Built around the RKJXV122400R ThumbPointer™ stick controller.": "RKJXV122400R ThumbPointer™スティックコントローラーを搭載。",
    "Single-shaft directional input with lever return mechanism.": "レバー復帰機構を備えた単軸の方向入力。",
    "Center push switch integrated into the control element.": "操作部に中央プッシュスイッチを内蔵。",
    "Component has 10kΩ total resistance with up to 23° operating angle in each direction.": "部品の全抵抗値は10 kΩで、各方向の操作角度は最大23°。",
    "High durability with 2,000,000 directional cycles and 500,000 center-push cycles.": "方向操作200万回、中央プッシュ50万回の高耐久設計。",
    "Core component": "主要部品",
    "Component Maximum operating voltage": "部品の最大動作電圧",
    "Operating angle": "操作角度",
    "23° max. in each direction": "各方向最大23°",
    "Center push": "中央プッシュ",
    "Included, 0.4(+0.5, -0.3) mm travel": "搭載、ストローク0.4（+0.5、-0.3）mm",
    "Directional operating force": "方向操作力",
    "Push operating force": "プッシュ操作力",
    "2,000,000 directional cycles; 500,000 push cycles": "方向操作200万回、プッシュ操作50万回",
    "Official overview and outline specifications for the RKJXV122400R ThumbPointer™ HMI component.": "RKJXV122400R ThumbPointer™ HMI部品の公式概要と主要仕様です。",
    "Schematic documentation of for the Alps Alpine ThumbPointer™ HMI Board (Qwiic).": "Alps Alpine ThumbPointer™ HMIボード（Qwiic）の回路図です。"
  });

  Object.assign(japanese, {
    "Tilted view of the Alps Alpine Valley - Development Kit": "Alps Alpine Valley 開発キットの斜めからの画像",
    "Interactive 3D model of the Alps Alpine Valley - Development Kit": "Alps Alpine Valley 開発キットのインタラクティブ3Dモデル",
    "Side view of the Alps Alpine Valley Development Kit buttons": "Alps Alpine Valley 開発キットのボタン側面図",
    "Side view of the Alps Alpine Valley Development Kit Qwiic connectors": "Alps Alpine Valley 開発キットのQwiicコネクター側面図",
    "Front face view of the Dual Switching Magnetic Sensor Board (Qwiic)": "デュアルスイッチング磁気センサーボード（Qwiic）の表面図",
    "Interactive 3D model of the Dual Switching Magnetic Sensor Board (Qwiic)": "デュアルスイッチング磁気センサーボード（Qwiic）のインタラクティブ3Dモデル",
    "Back face view of the Dual Switching Magnetic Sensor Board (Qwiic)": "デュアルスイッチング磁気センサーボード（Qwiic）の裏面図",
    "Front face view of the Force Sensor Board (Qwiic)": "荷重センサーボード（Qwiic）の表面図",
    "Interactive 3D model of the Force Sensor Board (Qwiic)": "荷重センサーボード（Qwiic）のインタラクティブ3Dモデル",
    "Back face view of the Force Sensor Board (Qwiic)": "荷重センサーボード（Qwiic）の裏面図",
    "Front face view of both Resistive Position Sensor Board (Qwiic) variants (RDC9 & RD6)": "抵抗式ポジションセンサーボード（Qwiic）のRDC9・RD6両バリエーションの表面図",
    "Interactive 3D model of the Resistive Position Sensor Board (Qwiic) - (both variant components populated)": "抵抗式ポジションセンサーボード（Qwiic）のインタラクティブ3Dモデル（両バリエーションの部品を表示）",
    "Front face view of the Resistive Position Sensor Board (Qwiic) - Variant RDC9": "抵抗式ポジションセンサーボード（Qwiic）RDC9バリエーションの表面図",
    "Front face view of the Resistive Position Sensor Board (Qwiic) - Variant RD6": "抵抗式ポジションセンサーボード（Qwiic）RD6バリエーションの表面図",
    "Back face view of the Resistive Position Sensor Board (Qwiic) (both variant RDC9 & RD6 components populated)": "抵抗式ポジションセンサーボード（Qwiic）の裏面図（RDC9・RD6両バリエーションの部品を表示）",
    "Front face view of the ThumbPointer™ HMI Board (Qwiic)": "ThumbPointer™ HMIボード（Qwiic）の表面図",
    "Interactive 3D model of the ThumbPointer HMI Board (Qwiic)": "ThumbPointer HMIボード（Qwiic）のインタラクティブ3Dモデル",
    "Back face view of the ThumbPointer™ HMI Board (Qwiic)": "ThumbPointer™ HMIボード（Qwiic）の裏面図",
    "Alps Alpine HMI Development Kit overview": "Alps Alpine HMI開発キットの概要",
    "Alps Alpine Sensor Development Kit overview": "Alps Alpine センサー開発キットの概要",
    "Alps Alpine Valley Development Kit included in the HMI Development Kit": "HMI開発キットに含まれるAlps Alpine Valley 開発キット",
    "RDC9 Resistive Position Sensor Board included in the HMI Development Kit": "HMI開発キットに含まれるRDC9抵抗式ポジションセンサーボード",
    "RD6 Resistive Position Sensor Board included in the HMI Development Kit": "HMI開発キットに含まれるRD6抵抗式ポジションセンサーボード",
    "ThumbPointer HMI Board included in the HMI Development Kit": "HMI開発キットに含まれるThumbPointer HMIボード",
    "Alps Alpine Heavy type Haptic Reactor included in the HMI Development Kit": "HMI開発キットに含まれるAlps Alpine 重荷重型ハプティックリアクター",
    "Alps Alpine Valley Development Kit included in the Sensor Development Kit": "センサー開発キットに含まれるAlps Alpine Valley 開発キット",
    "Dual Switching Magnetic Sensor Board included in the Sensor Development Kit": "センサー開発キットに含まれるデュアルスイッチング磁気センサーボード",
    "Force Sensor Board included in the Sensor Development Kit": "センサー開発キットに含まれる荷重センサーボード",
    "Cirque Yeti 2 module included in the Sensor Development Kit": "センサー開発キットに含まれるCirque Yeti 2モジュール"
  });

  Object.assign(japanese, {
    "Choose language": "言語を選択",
    "Choose product image": "製品画像を選択",
    "Show previous product image": "前の製品画像を表示",
    "Show next product image": "次の製品画像を表示",
    "Available development bundles": "購入可能な開発キットのバンドル",
    "Available part numbers": "購入可能な品番",
    "Product sections": "製品ページのセクション",
    "Qwiic logo": "Qwiicロゴ",
    "Peak Development Suite - PC Application icon": "Peak Development Suite PCアプリケーションのアイコン",
    "Alps Alpine Valley - Development Kit image carousel": "Alps Alpine Valley 開発キットの画像カルーセル",
    "Dual Switching Magnetic Sensor Board (Qwiic) image carousel": "デュアルスイッチング磁気センサーボード（Qwiic）の画像カルーセル",
    "Force Sensor Board (Qwiic) image carousel": "荷重センサーボード（Qwiic）の画像カルーセル",
    "HMI Development Kit image carousel": "HMI開発キットの画像カルーセル",
    "Resistive Position Sensor Board (Qwiic) image carousel": "抵抗式ポジションセンサーボード（Qwiic）の画像カルーセル",
    "Sensor Development Kit image carousel": "センサー開発キットの画像カルーセル",
    "ThumbPointer™ HMI Board (Qwiic) image carousel": "ThumbPointer™ HMIボード（Qwiic）の画像カルーセル"
  });

  Object.assign(japanese, {
    "1,000,000 cycles": "100万回",
    "10,000,000 cycles": "1,000万回",
    "500,000 cycles": "50万回"
  });

  Object.assign(japanese, {
    "← Back to Getting Started": "← はじめに戻る",
    "Page": "ページ",
    "- 3.3 V power reference for the programming connection.": "- プログラミング接続用の3.3 V電源基準です。",
    "- Common ground reference.": "- 共通グランド基準です。",
    "- Serial Wire Debug clock signal.": "- Serial Wire Debugのクロック信号です。",
    "- Serial Wire Debug data signal.": "- Serial Wire Debugのデータ信号です。",
    "- Microcontroller reset signal.": "- マイクロコントローラーのリセット信号です。",
    "When using the Alps Alpine Valley Development Board, continue to the": "Alps Alpine Valley 開発ボードを使用する場合は、",
    "to get more detailed configuration, setup, and usage information. If using a custom solution, you can continue with this page.": "で設定、セットアップ、使用方法の詳細をご確認ください。カスタムソリューションを使用する場合は、このページを続けてお読みください。",
    "A magnet with identifiable north and south poles": "N極とS極を識別できる磁石",
    "For span calibration: a steady, known calibration mass or force": "スパン校正用：安定した既知の校正用おもりまたは荷重",
    "Example: two-pack educational bar magnets with clearly marked north and south poles. View the Amazon listing.": "例：N極とS極が明確に表示された学習用棒磁石2本セット。Amazonの商品ページをご覧ください。",
    "Example: a 1 kg calibration weight provides approximately 9.81 N, within the recommended 7-10 N span-calibration range. View the Amazon listing.": "例：1 kgの校正用おもりは約9.81 Nの荷重をかけられ、推奨スパン校正範囲の7～10 Nに収まります。Amazonの商品ページをご覧ください。",
    "The raw reading can be converted to an approximate angle.": "生の読み取り値は、おおよその角度に換算できます。",
    "Download the Dual Switching Magnetic Sensor Board schematic.": "デュアルスイッチング磁気センサーボードの回路図をダウンロードします。",
    "Download the Force Sensor Board schematic.": "荷重センサーボードの回路図をダウンロードします。",
    "Download the Resistive Position Sensor Board schematic.": "抵抗式ポジションセンサーボードの回路図をダウンロードします。",
    "Download the ThumbPointer HMI Board schematic.": "ThumbPointer HMIボードの回路図をダウンロードします。",
    "Copy example code": "サンプルコードをコピー",
    "Guide section navigation": "ガイドのセクションナビゲーション",
    "Qwiic cable 300 mm product image": "300 mm Qwiicケーブルの製品画像",
    "Arduino UNO R4 WiFi development board": "Arduino UNO R4 WiFi開発ボード",
    "Red and blue educational bar magnets with identifiable north and south poles": "N極とS極を識別できる赤と青の学習用棒磁石",
    "One kilogram calibration weight for Force Sensor span calibration": "荷重センサーのスパン校正用1 kgおもり"
  });

  Object.assign(japanese, {
    "Getting Started | Alps Alpine Development Hub": "はじめに | Alps Alpine 開発ハブ",
    "Getting Started - Dual Switching Magnetic Sensor Board (Qwiic) | Alps Alpine Development Hub": "はじめに - デュアルスイッチング磁気センサーボード（Qwiic） | Alps Alpine 開発ハブ",
    "Getting Started - Force Sensor Board (Qwiic) | Alps Alpine Development Hub": "はじめに - 荷重センサーボード（Qwiic） | Alps Alpine 開発ハブ",
    "Getting Started - Resistive Position Sensor Board (Qwiic) | Alps Alpine Development Hub": "はじめに - 抵抗式ポジションセンサーボード（Qwiic） | Alps Alpine 開発ハブ",
    "Getting Started - ThumbPointer™ HMI Board (Qwiic) | Alps Alpine Development Hub": "はじめに - ThumbPointer™ HMIボード（Qwiic） | Alps Alpine 開発ハブ"
  });

  Object.assign(japanese, {
    "Available in Sensor Development Kit": "センサー開発キットで購入可能",
    "Available in HMI Development Kit": "HMI開発キットで購入可能",
    "RDC9: Available in HMI Development Kit": "RDC9：HMI開発キットで購入可能",
    "RD6: Available in HMI Development Kit": "RD6：HMI開発キットで購入可能"
  });

  Object.assign(japanese, {
    "Dual Switching Magnetic Sensor Board (Qwiic) overview image": "デュアルスイッチング磁気センサーボード（Qwiic）の概要画像",
    "Dual Switching Magnetic Sensor Board SWD programming pins": "デュアルスイッチング磁気センサーボードのSWDプログラミングピン",
    "Dual Switching Magnetic Sensor Board Qwiic connectors": "デュアルスイッチング磁気センサーボードのQwiicコネクター",
    "Dual Switching Magnetic Sensor Board I2C jumpers": "デュアルスイッチング磁気センサーボードのI2Cジャンパー",
    "Dual Switching Magnetic Sensor Board I2C address pads": "デュアルスイッチング磁気センサーボードのI2Cアドレスパッド",
    "Dual Switching Magnetic Sensor Board power LED": "デュアルスイッチング磁気センサーボードの電源LED",
    "Dual Switching Magnetic Sensor Board dimensions drawing": "デュアルスイッチング磁気センサーボードの寸法図",
    "Dual Switching Magnetic Sensor Board connected to a custom development platform": "カスタム開発プラットフォームに接続されたデュアルスイッチング磁気センサーボード",
    "Force Sensor Board (Qwiic) overview image": "荷重センサーボード（Qwiic）の概要画像",
    "Force Sensor Board component overview": "荷重センサーボードの部品概要",
    "Force Sensor Board SWD programming pins": "荷重センサーボードのSWDプログラミングピン",
    "Force Sensor Board Qwiic connectors": "荷重センサーボードのQwiicコネクター",
    "Force Sensor Board I2C jumpers": "荷重センサーボードのI2Cジャンパー",
    "Force Sensor Board I2C address pads": "荷重センサーボードのI2Cアドレスパッド",
    "Force Sensor Board power LED": "荷重センサーボードの電源LED",
    "Force Sensor Board dimensions drawing": "荷重センサーボードの寸法図",
    "Force Sensor Board connected to a custom development platform": "カスタム開発プラットフォームに接続された荷重センサーボード",
    "Resistive Position Sensor Board (Qwiic) overview image": "抵抗式ポジションセンサーボード（Qwiic）の概要画像",
    "Resistive Position Sensor Board RDC9 SWD programming pins": "抵抗式ポジションセンサーボードRDC9のSWDプログラミングピン",
    "Resistive Position Sensor Board RDC9 Qwiic connectors": "抵抗式ポジションセンサーボードRDC9のQwiicコネクター",
    "Resistive Position Sensor Board RDC9 I2C jumpers": "抵抗式ポジションセンサーボードRDC9のI2Cジャンパー",
    "Resistive Position Sensor Board RDC9 I2C address pads": "抵抗式ポジションセンサーボードRDC9のI2Cアドレスパッド",
    "Resistive Position Sensor Board RDC9 power LED": "抵抗式ポジションセンサーボードRDC9の電源LED",
    "Resistive Position Sensor Board dimensions drawing": "抵抗式ポジションセンサーボードの寸法図",
    "Resistive Position Sensor Boards connected to a custom development platform": "カスタム開発プラットフォームに接続された抵抗式ポジションセンサーボード",
    "ThumbPointer HMI Board (Qwiic) overview image": "ThumbPointer HMIボード（Qwiic）の概要画像",
    "ThumbPointer HMI Board SWD programming pins": "ThumbPointer HMIボードのSWDプログラミングピン",
    "ThumbPointer HMI Board Qwiic connectors": "ThumbPointer HMIボードのQwiicコネクター",
    "ThumbPointer HMI Board I2C jumpers": "ThumbPointer HMIボードのI2Cジャンパー",
    "ThumbPointer HMI Board I2C address pads": "ThumbPointer HMIボードのI2Cアドレスパッド",
    "ThumbPointer HMI Board power LED": "ThumbPointer HMIボードの電源LED",
    "ThumbPointer HMI Board dimensions drawing": "ThumbPointer HMIボードの寸法図",
    "ThumbPointer HMI Board connected to a custom development platform": "カスタム開発プラットフォームに接続されたThumbPointer HMIボード"
  });

  const guideSpanish = {
    "/getting_started/dual-magnetic-module/": {
      intro: "La placa de sensor magnético de doble conmutación Alps Alpine (Qwiic) informa si detecta un polo norte, un polo sur o ningún polo. Se comunica por I2C mediante el sistema Qwiic Connect y es compatible con la clase <code>SenseKitDualSwitchingMagneticSensor</code> de la biblioteca Arduino Alps Alpine SenseKit.",
      "software-intro": "<p>Instale este repositorio como una biblioteca de Arduino y abra <strong>File &gt; Examples &gt; Alps Alpine SenseKit &gt; DualSwitchingMagneticSensor</strong>. Seleccione la placa y el puerto serie, cargue el sketch y abra el Monitor Serie a 9600 baudios.</p><p>El ejemplo comienza llamando a <code>begin()</code> e <code>isConnected()</code>. Imprime la detección de polo con formato y los dos estados de interruptor sin procesar.</p>",
      "functions-summary": "A continuación se muestra una lista de las funciones disponibles para la placa de sensor magnético de doble conmutación (Qwiic), junto con una descripción de su propósito y uso.",
      troubleshooting: "<li>Si <code>isConnected()</code> falla, verifique la orientación del cable Qwiic, la alimentación, las conexiones SDA y SCL, y la dirección I2C seleccionada.</li><li>Si no se detecta un polo, acerque el imán y pruebe la cara opuesta. La intensidad y la orientación del campo magnético afectan el resultado.</li><li>Si los estados de interruptor sin procesar parecen invertidos, recuerde que son activos en nivel bajo.</li>"
    },
    "/getting_started/force-sensor-module/": {
      intro: "La placa de sensor de fuerza Alps Alpine (Qwiic) informa la fuerza aplicada calibrada en newtons y su voltaje diferencial amplificado subyacente. Se comunica por I2C mediante el sistema Qwiic Connect y es compatible con la clase <code>SenseKitForceSensor</code> de la biblioteca Arduino Alps Alpine SenseKit. La clase también proporciona controles de calibración de cero y de escala.",
      "software-intro": "<p>Instale este repositorio como una biblioteca de Arduino y abra <strong>File &gt; Examples &gt; Alps Alpine SenseKit &gt; ForceSensor</strong>. Seleccione la placa y el puerto serie, cargue el sketch y abra el Monitor Serie a 9600 baudios.</p><p>El ejemplo básico comienza llamando a <code>begin()</code> e <code>isConnected()</code>. Imprime la fuerza con formato en newtons y el voltaje bruto del amplificador.</p><p>Para la calibración interactiva de cero y escala, abra <strong>File &gt; Examples &gt; Alps Alpine SenseKit &gt; ForceSensorCalibration</strong>.</p>",
      "functions-summary": "A continuación se muestra una lista de las funciones disponibles para la placa de sensor de fuerza (Qwiic), junto con una descripción de su propósito y uso.",
      calibration: "<p>Realice la calibración de cero sin carga sobre el sensor y manténgalo inmóvil. Espere hasta que <code>getDataReady()</code> devuelva <code>0x01</code>, aplique una fuerza conocida estable y llame a <code>performSpanCalibration(knownForceN)</code>. La fuerza recomendada para la calibración de escala es de 7 a 10 N.</p><pre><code data-language=\"cpp\">float knownForceN = massGrams * 0.00980665f;</code></pre><p>La calibración de cero borra la calibración de escala. Guarde los valores externamente con <code>getCalibrationValues()</code> y restáurelos con <code>setCalibrationValues()</code> después de encender el sistema.</p>",
      troubleshooting: "<li>Si no se encuentra el sensor, compruebe el cable, el cableado I2C, la alimentación y la dirección, cuyo valor predeterminado es <code>0x74</code>.</li><li>Si la lectura sin carga no es cero, retire toda la carga, mantenga inmóvil el sensor y repita la calibración de cero.</li><li>Si la fuerza calibrada es imprecisa, repita la calibración de cero antes de realizar la calibración de escala con una fuerza conocida estable.</li>"
    },
    "/getting_started/resistive-position-sensor-module/": {
      intro: "La placa de sensor de posición resistivo Alps Alpine (Qwiic) informa la posición angular. Se comunica por I2C mediante el sistema Qwiic Connect y es compatible con la clase <code>SenseKitResistivePositionSensor</code> de la biblioteca Arduino Alps Alpine SenseKit. Admite ambas variantes de la placa: RDC9 informa de 0 a 260 grados y RD6 de 0 a 320 grados.",
      "software-intro": "<p>Instale este repositorio como una biblioteca de Arduino y abra <strong>File &gt; Examples &gt; Alps Alpine SenseKit &gt; ResistivePositionSensorVariantA</strong> para la variante RDC9 o <strong>ResistivePositionSensorVariantB</strong> para RD6. Seleccione la placa y el puerto serie, cargue el sketch y abra el Monitor Serie a 9600 baudios.</p><p>Ambos ejemplos comienzan llamando a <code>begin()</code> e <code>isConnected()</code>. Imprimen el ángulo con formato y el valor de posición bruto de 12 bits.</p>",
      "functions-summary": "A continuación se muestra una lista de las funciones disponibles para la placa de sensor de posición resistivo (Qwiic), junto con una descripción de su propósito y uso.",
      troubleshooting: "<li>Si <code>isConnected()</code> falla, compruebe el cable, el cableado I2C, la alimentación, la variante de placa seleccionada y la dirección.</li><li>Si el intervalo angular es incorrecto, confirme que la variante RDC9 o RD6 seleccionada coincide con la placa instalada.</li><li>Si las lecturas son inestables, compruebe el acoplamiento mecánico y use el actuador dentro de su intervalo de movimiento especificado.</li>"
    },
    "/getting_started/thumbpointer-module/": {
      intro: "La placa HMI ThumbPointer Alps Alpine (Qwiic) es un control de pulgar de dos ejes con un interruptor de pulsación integrado. <code>SenseKitThumbPointer</code> devuelve la posición X/Y normalizada, el estado del interruptor y lecturas analógicas brutas de 12 bits, además de proporcionar calibración del centro.",
      "software-intro": "<p>Instale este repositorio como una biblioteca de Arduino y abra <strong>File &gt; Examples &gt; Alps Alpine SenseKit &gt; ThumbPointer</strong>. Seleccione la placa y el puerto serie, cargue el sketch y abra el Monitor Serie a 9600 baudios.</p><p>El ejemplo básico comienza llamando a <code>begin()</code> e <code>isConnected()</code>. Imprime la posición X/Y con formato, el estado del interruptor y las lecturas X/Y brutas de 12 bits.</p><p>Si necesita establecer el centro mecánico neutro durante el arranque, abra <strong>File &gt; Examples &gt; Alps Alpine SenseKit &gt; ThumbPointerCalibration</strong>.</p>",
      "functions-summary": "A continuación se muestra una lista de las funciones disponibles para la placa HMI ThumbPointer (Qwiic), junto con una descripción de su propósito y uso.",
      calibration: "<p>Mantenga el control sin tocar en su centro mecánico y llame a <code>performBuiltInCalibration()</code>. Espere a que <code>getDataReady()</code> devuelva <code>0x01</code> antes de solicitar lecturas. La calibración del centro se borra al encender el sistema, por lo que debe repetirse durante el inicio cuando sea necesaria.</p>",
      troubleshooting: "<li>Si no se encuentra la placa, compruebe la conexión Qwiic/I2C, la alimentación y la dirección seleccionada.</li><li>Si la lectura central está desviada, realice la calibración del centro manteniendo el control sin tocar en su centro mecánico.</li><li>Si el estado de pulsación parece invertido, distinga entre el interruptor con formato activo alto y el interruptor bruto activo bajo.</li>"
    }
  };

  Object.assign(guideSpanish["/getting_started/dual-magnetic-module/"], {
    "functions-table": "<tr><td><code>begin()</code></td><td>Inicializa el bus I2C seleccionado.</td></tr><tr><td><code>isConnected()</code></td><td>Confirma que responde la placa de sensor esperada.</td></tr><tr><td><code>getFormattedValues(&amp;pole)</code></td><td>Lee <code>NoPoleDetected</code>, <code>SouthPoleDetected</code> o <code>NorthPoleDetected</code>.</td></tr><tr><td><code>getRawValues(&amp;values)</code></td><td>Lee las salidas individuales de los interruptores sur y norte.</td></tr><tr><td><code>getDetectedMagneticPole()</code></td><td>Devuelve directamente el valor de polo con formato.</td></tr>",
    "functions-note": "<p>Las salidas de interruptor sin procesar son activas en nivel bajo: <code>SwitchDetected</code> (<code>0</code>) indica que el interruptor detecta su polo correspondiente, mientras que <code>SwitchNotDetected</code> (<code>1</code>) indica que no lo detecta. Compruebe siempre el resultado <code>bool</code> de <code>getFormattedValues()</code> o <code>getRawValues()</code> antes de usar la salida.</p>",
    "constructor-lead": "Para seleccionar una dirección o un bus I2C distinto del predeterminado, páselos al constructor.",
    troubleshooting: "<li>Si <code>isConnected()</code> falla, verifique la orientación del cable Qwiic, la alimentación, las conexiones SDA y SCL, y la dirección I2C seleccionada.</li><li>Si no se detecta un polo, acerque el imán y pruebe la cara opuesta. La intensidad y la orientación del campo magnético afectan el resultado.</li><li>Si los estados de interruptor sin procesar parecen invertidos, recuerde que son activos en nivel bajo.</li>"
  });

  Object.assign(guideSpanish["/getting_started/force-sensor-module/"], {
    "functions-table": "<tr><td><code>begin()</code></td><td>Inicializa el bus I2C seleccionado.</td></tr><tr><td><code>isConnected()</code></td><td>Confirma que responde la placa de sensor esperada.</td></tr><tr><td><code>getFormattedValues(&amp;forceN)</code></td><td>Lee la fuerza calibrada en newtons.</td></tr><tr><td><code>getRawValues(&amp;voltageV)</code></td><td>Lee el voltaje del amplificador ajustado por desplazamiento de cero.</td></tr><tr><td><code>performZeroCalibration()</code></td><td>Establece la línea base sin carga y borra la calibración de escala.</td></tr><tr><td><code>performSpanCalibration(knownForceN)</code></td><td>Establece la escala de fuerza usando una fuerza positiva conocida.</td></tr><tr><td><code>getCalibrationValues(&amp;values)</code></td><td>Lee la pendiente, el desplazamiento, la referencia de cero y la validez de la calibración de escala.</td></tr><tr><td><code>setCalibrationValues(values)</code></td><td>Aplica valores de calibración finitos guardados previamente.</td></tr>",
    "functions-note": "<p>Compruebe el valor de retorno de cada lectura u operación. Después de operaciones de cero, escala o configuración de calibración, espere a que <code>getDataReady()</code> devuelva <code>0x01</code> antes de realizar otra solicitud.</p>",
    calibration: "<p>Realice la calibración de cero con el sensor sin carga e inmóvil. Espere a que <code>getDataReady()</code> devuelva <code>0x01</code>, aplique una carga conocida estable y llame a <code>performSpanCalibration(knownForceN)</code>. La fuerza recomendada para la calibración de escala es de 7 a 10 N, aproximadamente de 714 a 1020 g. Convierta una masa en gramos a newtons con:</p><pre><code data-language=\"cpp\">float knownForceN = massGrams * 0.00980665f;</code></pre><p>La calibración de cero borra la calibración de escala. La calibración no se conserva después de perder alimentación: use <code>getCalibrationValues()</code> para guardar los valores externamente y <code>setCalibrationValues()</code> para restaurarlos después de encender el sistema.</p>",
    troubleshooting: "<li>Si no se encuentra el sensor, compruebe el cable, el cableado I2C, la alimentación y la dirección, cuyo valor predeterminado es <code>0x74</code>.</li><li>Si la lectura sin carga no es cero, repita la calibración de cero con toda la carga retirada y el sensor inmóvil.</li><li>Si la fuerza calibrada es inexacta, repita la calibración de cero antes de la calibración de escala y use una fuerza conocida y estable.</li><li>Si la calibración desaparece después de reiniciar, guarde <code>CalibrationValues</code> en la aplicación y restáurelos con <code>setCalibrationValues()</code>.</li>"
  });

  Object.assign(guideSpanish["/getting_started/resistive-position-sensor-module/"], {
    "functions-table": "<tr><td><code>begin()</code></td><td>Inicializa el bus I2C seleccionado.</td></tr><tr><td><code>isConnected()</code></td><td>Confirma que responde la placa de sensor esperada.</td></tr><tr><td><code>getFormattedValues(&amp;angleDegrees)</code></td><td>Lee el ángulo calculado por la placa en grados enteros.</td></tr><tr><td><code>getRawValues(&amp;position)</code></td><td>Lee el valor de posición bruto de 12 bits, de 0 a 4095.</td></tr><tr><td><code>getAngle()</code></td><td>Devuelve directamente el ángulo con formato.</td></tr><tr><td><code>getRawPosition()</code></td><td>Devuelve directamente la posición bruta.</td></tr><tr><td><code>getVariant()</code></td><td>Devuelve la variante configurada en el constructor.</td></tr>",
    "functions-note": "<p>Compruebe el resultado booleano de <code>getFormattedValues()</code> y <code>getRawValues()</code> antes de utilizar sus salidas. Las lecturas fuera del recorrido mecánico normal del componente pueden ser inesperadas.</p>",
    "constructor-lead": "Para la variante de placa RD6, construya la clase con <code>SenseKitResistivePositionSensor::VariantB</code>. Para utilizar una dirección no predeterminada, proporcione la variante y la dirección.",
    troubleshooting: "<li>Si <code>isConnected()</code> falla, compruebe el cable, el cableado I2C, la alimentación, la variante de placa seleccionada y la dirección.</li><li>Si el intervalo angular es incorrecto, confirme que la variante RDC9 o RD6 seleccionada coincide con la placa instalada.</li><li>Si las lecturas son inestables, inspeccione el acoplamiento mecánico y mantenga el actuador dentro de su recorrido especificado.</li>"
  });

  Object.assign(guideSpanish["/getting_started/thumbpointer-module/"], {
    "functions-table": "<tr><td><code>begin()</code></td><td>Inicializa el bus I2C seleccionado.</td></tr><tr><td><code>isConnected()</code></td><td>Confirma que responde la placa de sensor esperada.</td></tr><tr><td><code>getFormattedValues(&amp;values)</code></td><td>Lee valores X/Y normalizados de -1 a 1 y el estado del interruptor activo alto.</td></tr><tr><td><code>getRawValues(&amp;values)</code></td><td>Lee valores X/Y brutos de 0 a 4095 y el estado de interruptor bruto activo bajo.</td></tr><tr><td><code>performBuiltInCalibration()</code></td><td>Establece el centro mecánico actual como el cero de posición con formato.</td></tr><tr><td><code>getFormattedXPosition() / getFormattedYPosition()</code></td><td>Lee directamente un eje con formato.</td></tr><tr><td><code>getRawXPosition() / getRawYPosition()</code></td><td>Lee directamente un eje sin procesar.</td></tr>",
    "functions-note": "<p>Para los datos con formato, <code>0</code> es el centro y el interruptor usa <code>SwitchPressed</code> (<code>1</code>) al pulsarlo. El interruptor sin procesar es activo en nivel bajo: <code>0</code> significa pulsado y <code>1</code> significa no pulsado. Compruebe siempre el valor de retorno booleano de las funciones <code>get...Values()</code> antes de usar sus salidas.</p>",
    calibration: "<p>Mantenga el control sin tocar en su centro mecánico, llame a <code>performBuiltInCalibration()</code> y espere a que <code>getDataReady()</code> devuelva <code>0x01</code> antes de solicitar lecturas. La calibración del centro se borra al encender el sistema, por lo que debe repetirse cada vez que se inicia si la aplicación la requiere.</p>",
    troubleshooting: "<li>Si no se encuentra la placa, verifique la conexión Qwiic/I2C, la alimentación y la dirección seleccionada.</li><li>Si la lectura central está desviada, ejecute la calibración del centro con el control centrado mecánicamente y sin tocar.</li><li>Si el estado de pulsación parece invertido, distinga el interruptor con formato activo alto del interruptor bruto activo bajo.</li>"
  });

  const spanish = {
    "North America": "Norteamérica",
    "Development Hub": "Centro de Desarrollo",
    "Alps Alpine Development Hub home": "Inicio del Centro de Desarrollo de Alps Alpine",
    "Alps Alpine logo": "Logotipo de Alps Alpine",
    "Primary navigation": "Navegación principal",
    "Home": "Inicio",
    "Products": "Productos",
    "About": "Acerca de",
    "Contact": "Contacto",
    "GitHub": "GitHub",
    "Company Website": "Sitio web corporativo",
    "Alps Alpine North America, Inc.": "Alps Alpine North America, Inc.",
    "Copyright (c) 2026 Alps Alpine North America, Inc.": "Copyright (c) 2026 Alps Alpine North America, Inc.",
    "Development Initiative": "Iniciativa de desarrollo",
    "Innovating Value for Humans and Society on a Brighter Planet": "Innovamos para aportar valor a las personas y a la sociedad en un planeta más brillante",
    "Company Overview": "Descripción de la empresa",
    "Engineering development building blocks for connected products.": "Recursos de ingeniería para productos conectados.",
    "Development Products": "Productos de desarrollo",
    "About Us": "Acerca de nosotros",
    "Contact Us": "Contáctenos",
    "Evaluation Made Simple": "Evaluación simplificada",
    "Featured Development Platforms": "Plataformas de desarrollo destacadas",
    "Starter Platform": "Plataforma inicial",
    "Fast Integration/Evaluation": "Integración y evaluación rápidas",
    "Open-Source": "Código abierto",
    "Learn More": "Más información",
    "View Product Page": "Ver página del producto",
    "View Products": "Ver productos",
    "Back to Products": "Volver a productos",
    "Getting Started": "Primeros pasos",
    "Guide Directory for Kits, Boards, and Future Setup Resources.": "Directorio de guías para kits, placas y futuros recursos de configuración.",
    "Product Guides & Links": "Guías y enlaces de productos",
    "Open Getting Started Guide": "Abrir guía de primeros pasos",
    "Product Page": "Página del producto",
    "Required Materials": "Materiales necesarios",
    "Hardware Overview": "Descripción general del hardware",
    "Hardware Hookup": "Conexión del hardware",
    "Software Setup & Programming": "Configuración de software y programación",
    "Example Code": "Código de ejemplo",
    "Troubleshooting": "Solución de problemas",
    "Resources & Going Further": "Recursos y próximos pasos",
    "Introduction": "Introducción",
    "Hookup Guide Wishlist": "Lista de materiales para la guía de conexión",
    "Suggested Reading": "Lectura recomendada",
    "Pins (SWD Programming)": "Pines (programación SWD)",
    "Qwiic Connectors": "Conectores Qwiic",
    "I2C Jumpers": "Puentes I2C",
    "I2C Address Pads": "Almohadillas de dirección I2C",
    "Power LED": "LED de alimentación",
    "Board Dimensions": "Dimensiones de la placa",
    "Alps Alpine Valley Board Hookup": "Conexión de la placa Alps Alpine Valley",
    "Custom Solution Hookup": "Conexión de solución personalizada",
    "Note:": "Nota:",
    "Need Support:": "¿Necesita asistencia?",
    "Check GitHub Repository": "Ver repositorio de GitHub",
    "Arduino Library Functions": "Funciones de la biblioteca Arduino",
    "Function": "Función",
    "Description": "Descripción",
    "Component Calibration": "Calibración del componente",
    "View I2C Message Format Interface Document": "Ver documento de interfaz de formato de mensajes I2C",
    "Copy Code": "Copiar código",
    "Available": "Disponible",
    "Coming Soon": "Próximamente",
    "Product Overview": "Descripción del producto",
    "Getting Started / Setup Guide": "Guía de primeros pasos y configuración",
    "Product Document": "Documento del producto",
    "Schematic": "Esquemático",
    "3D Print File": "Archivo de impresión 3D",
    "Board Files (ZIP)": "Archivos de la placa (ZIP)",
    "KiCad PCB": "PCB de KiCad",
    "3D-Printed Knob STL": "STL de perilla impresa en 3D",
    "3D-Printed Rotary Knob STL": "STL de perilla giratoria impresa en 3D",
    "3D-Printed Board Table Attachment STL": "STL de accesorio de mesa para placa impreso en 3D",
    "3D-Printed Table Button STL": "STL de botón de mesa impreso en 3D",
    "Dual Switching Magnetic Sensor Board (Qwiic)": "Placa de sensor magnético de doble conmutación (Qwiic)",
    "ThumbPointer™ HMI Board (Qwiic)": "Placa HMI ThumbPointer™ (Qwiic)",
    "Force Sensor Board (Qwiic)": "Placa de sensor de fuerza (Qwiic)",
    "Resistive Position Sensor Board (Qwiic)": "Placa de sensor de posición resistivo (Qwiic)",
    "Sensor Development Kit": "Kit de desarrollo de sensores",
    "HMI Development Kit": "Kit de desarrollo HMI",
    "Development Kit": "Kit de desarrollo",
    "Inquiry Form": "Formulario de consulta",
    "Support Type": "Tipo de asistencia",
    "Developer Support": "Asistencia para desarrolladores",
    "Parts Inquiry": "Consulta de piezas",
    "General Questions": "Preguntas generales",
    "Warranty Support": "Asistencia de garantía",
    "Name": "Nombre",
    "Email": "Correo electrónico",
    "Brief Description": "Descripción breve",
    "Message": "Mensaje",
    "Send Inquiry": "Enviar consulta",
    "Choose language": "Elegir idioma",
    "English": "Inglés",
    "Japanese": "Japonés",
    "Page not found.": "Página no encontrada.",
    "The requested page could not be found. Use the navigation above to return to the main site sections.": "No se encontró la página solicitada. Use la navegación de arriba para volver a las secciones principales del sitio."
  };

  Object.assign(spanish, {
    "Alps Alpine North America's goal is to provide access to development resources designed to simplify prototyping, accelerate validation, and support a smoother path from concept to connected product integration.": "El objetivo de Alps Alpine North America es proporcionar recursos de desarrollo que simplifiquen el prototipado, aceleren la validación y faciliten el camino desde el concepto hasta la integración de productos conectados.",
    "Customer enablement starts with clearer access to tools and examples.": "El apoyo a los clientes comienza con un acceso más claro a herramientas y ejemplos.",
    "Access tools, modules, and examples that support faster evaluation and integration.": "Acceda a herramientas, módulos y ejemplos que permiten una evaluación e integración más rápidas.",
    "Learn how Alps Alpine supports connected product development through engineering expertise and innovation.": "Conozca cómo Alps Alpine apoya el desarrollo de productos conectados mediante experiencia en ingeniería e innovación.",
    "Reach out to discuss resources, technical questions, or project support.": "Comuníquese con nosotros para hablar sobre recursos, preguntas técnicas o asistencia para proyectos.",
    "Alps Alpine Valley - Development Kit": "Alps Alpine Valley - Kit de desarrollo",
    "Sensor & HMI Board Library": "Biblioteca de placas de sensores y HMI",
    "Alps Alpine Sensor & HMI Boards - w/ Qwiic": "Placas de sensores y HMI Alps Alpine con Qwiic",
    "Collaborative Platform Support": "Compatibilidad con plataformas colaborativas",
    "About Cirque": "Acerca de Cirque",
    "Alps Alpine Group": "Grupo Alps Alpine",
    "Capacitive Touch Collaboration": "Colaboración en tacto capacitivo",
    "Developer Resources": "Recursos para desarrolladores",
    "Explore Cirque Development Resources": "Explorar recursos de desarrollo de Cirque",
    "Contact Alps Alpine North America for development and product support.": "Comuníquese con Alps Alpine North America para obtener asistencia de desarrollo y productos.",
    "Who We Are": "Quiénes somos",
    "Company Direction": "Dirección de la empresa",
    "Business Areas": "Áreas de negocio",
    "Components": "Componentes",
    "Sensor and Communication": "Sensores y comunicaciones",
    "Mobility": "Movilidad",
    "North America Presence": "Presencia en Norteamérica",
    "Automotive": "Automoción",
    "Sensors": "Sensores",
    "Connectivity": "Conectividad",
    "Development Resources": "Recursos de desarrollo",
    "How This Site Helps": "Cómo ayuda este sitio",
    "Visit North America Site": "Visitar el sitio de Norteamérica",
    "View GitHub Organization": "Ver la organización de GitHub",
    "Submit product questions, collaboration requests, or general support inquiries.": "Envíe preguntas sobre productos, solicitudes de colaboración o consultas generales de asistencia.",
    "For open-source code-related issues on a public GitHub repository, please submit the issue to the corresponding repository.": "Para problemas relacionados con código abierto en un repositorio público de GitHub, envíe un issue al repositorio correspondiente.",
    "Alps Alpine GitHub Organization": "Organización de GitHub de Alps Alpine",
    "For all other support requests, please fill out the contact form, and a support representative will get back to you shortly.": "Para cualquier otra solicitud de asistencia, complete el formulario de contacto y un representante de soporte se comunicará con usted en breve.",
    "Select support type": "Seleccione el tipo de asistencia",
    "Your name": "Su nombre",
    "your.email@example.com": "Ingrese su correo electrónico",
    "Short summary of your request": "Resumen breve de su solicitud",
    "Tell us how we can help.": "Cuéntenos cómo podemos ayudarle.",
    "Alps Alpine Valley Development Kit / Bundles": "Kit de desarrollo Alps Alpine Valley / Paquetes",
    "Navigate to your specific product to find helpful setup guides and linked resources that can assist with getting started and continued product use.": "Seleccione su producto para encontrar guías de configuración y recursos vinculados que le ayuden a comenzar y continuar usando el producto.",
    "Development Product": "Producto de desarrollo",
    "Part Number:": "Número de pieza:",
    "Coming Soon for Purchase": "Próximamente disponible para compra",
    "Purchase on Mouser": "Comprar en Mouser",
    "Available for purchase in bundles": "Disponible para comprar en paquetes",
    "Helpful Documents & Links": "Documentos y enlaces útiles",
    "Bundle Options": "Opciones de paquetes",
    "Included in Development Bundles": "Incluido en paquetes de desarrollo",
    "Overview": "Descripción general",
    "Features & Specs": "Características y especificaciones",
    "PC Application": "Aplicación para PC",
    "Documentation": "Documentación",
    "What's Included": "Qué incluye",
    "Purchase Board": "Comprar placa",
    "Sections": "Secciones",
    "Setup Prep": "Preparación de la configuración",
    "Board Summary": "Resumen de la placa",
    "Board Features": "Características de la placa",
    "Connections": "Conexiones",
    "Firmware": "Firmware",
    "Reference": "Referencia",
    "Support": "Asistencia",
    "Links": "Enlaces",
    "To follow along with this tutorial, you will need the materials listed below. Depending on the equipment you already have, you may not need every item. Review the guide and adjust your list as needed before getting started.": "Para seguir este tutorial, necesitará los materiales indicados a continuación. Según el equipo que ya tenga, es posible que no necesite todos los artículos. Revise la guía y ajuste la lista según sea necesario antes de comenzar.",
    "The primary Alps Alpine Sensor/HMI board used throughout this hookup guide.": "La placa principal de sensor/HMI Alps Alpine utilizada en esta guía de conexión.",
    "Qwiic Cable - 300 mm (or comparable)": "Cable Qwiic - 300 mm (o equivalente)",
    "Recommended evaluation platform for quick Sensor/HMI board bring-up, interface testing, and future PEAK workflow support.": "Plataforma de evaluación recomendada para la puesta en marcha rápida de placas de sensores/HMI, pruebas de interfaz y compatibilidad futura con el flujo de trabajo PEAK.",
    "If you are not already familiar with the Qwiic ecosystem, we recommend reviewing the overview before moving into board hookup and software setup.": "Si aún no conoce el ecosistema Qwiic, le recomendamos revisar la descripción general antes de continuar con la conexión de la placa y la configuración del software.",
    "Qwiic Connect System": "Sistema Qwiic Connect",
    "Alps Alpine Valley Development Board": "Placa de desarrollo Alps Alpine Valley",
    "Existing MCU Platform": "Plataforma MCU existente",
    "OR": "O",
    "This board is built around its primary Alps Alpine component and includes supporting features that are important during setup and development. The sections below identify the key board elements, connections, and configuration points to be aware of before bringing the board into your project.": "Esta placa se basa en su componente principal de Alps Alpine e incluye características complementarias importantes durante la configuración y el desarrollo. Las secciones siguientes identifican los elementos, conexiones y puntos de configuración clave que debe conocer antes de incorporar la placa a su proyecto.",
    "These pins provide Serial Wire Debug (SWD) access for advanced users who need to reflash or modify the firmware running on the board's onboard STM32 microcontroller. They are not required for normal Qwiic operation.": "Estos pines proporcionan acceso Serial Wire Debug (SWD) para usuarios avanzados que necesitan volver a programar o modificar el firmware del microcontrolador STM32 integrado en la placa. No son necesarios para el funcionamiento normal de Qwiic.",
    "3.3 V power reference for the programming connection.": "Referencia de alimentación de 3,3 V para la conexión de programación.",
    "Common ground reference.": "Referencia de tierra común.",
    "Serial Wire Debug clock signal.": "Señal de reloj Serial Wire Debug.",
    "Serial Wire Debug data signal.": "Señal de datos Serial Wire Debug.",
    "Microcontroller reset signal.": "Señal de restablecimiento del microcontrolador.",
    "Each board includes two standard Qwiic connectors that provide power and I2C connectivity. Both connectors share the same bus, allowing compatible Qwiic devices to be daisy chained together.": "Cada placa incluye dos conectores Qwiic estándar que proporcionan alimentación y conectividad I2C. Ambos comparten el mismo bus, lo que permite conectar en cadena dispositivos Qwiic compatibles.",
    "Default": "Predeterminado",
    "Alternate 1": "Alternativa 1",
    "Alternate 2": "Alternativa 2",
    "Alternate 3": "Alternativa 3",
    "Address Selection": "Selección de dirección",
    "This code/library has been written and tested on Arduino IDE version 2.3.10.": "Este código/biblioteca se ha escrito y probado con Arduino IDE versión 2.3.10.",
    "If this is your first time using Arduino, please review our tutorial on": "Si es la primera vez que usa Arduino, revise nuestro tutorial sobre",
    "installing the Arduino IDE": "la instalación del IDE de Arduino",
    "installation guide": "guía de instalación",
    "If you wish to use or learn the I2C message formats directly, you can follow the document below.": "Si desea utilizar o conocer directamente los formatos de mensajes I2C, puede consultar el documento siguiente.",
    "contact page": "página de contacto",
    "GitHub repository": "repositorio de GitHub",
    "Download the Alps Alpine Valley Development Kit getting-started and setup guide.": "Descargue la guía de primeros pasos y configuración del kit de desarrollo Alps Alpine Valley.",
    "Alps Alpine Valley Development Kit getting-started and setup guide": "Guía de primeros pasos y configuración del kit de desarrollo Alps Alpine Valley",
    "KiCad Files": "Archivos de KiCad",
    "Board design files will be provided in a future release.": "Los archivos de diseño de la placa se proporcionarán en una versión futura.",
    "A board-dimensions drawing will be added when the image is available.": "Se añadirá un dibujo de dimensiones de la placa cuando la imagen esté disponible.",
    "Browse the Alps Alpine public repositories for Arduino libraries and example projects.": "Explore los repositorios públicos de Alps Alpine para bibliotecas de Arduino y proyectos de ejemplo.",
    "Resistive Position Sensor Board (Qwiic) - (RDC9 & RD6 Variants)": "Placa de sensor de posición resistivo (Qwiic) - (variantes RDC9 y RD6)",
    "Component Development Board (Qwiic)": "Placa de desarrollo de componentes (Qwiic)",
    "COMPONENT DEVELOPMENT BOARD (Qwiic)": "PLACA DE DESARROLLO DE COMPONENTES (Qwiic)",
    "A bundled development package for exploring Alps Alpine magnetic, force, and Cirque capacitive sensing technology. Includes the Alps Alpine Valley Development Board, Magnetic Sensor, Force Sensor, Cirque Capacitive Sensor, & accessories.": "Un paquete de desarrollo para explorar las tecnologías de detección magnética y de fuerza de Alps Alpine y la detección capacitiva de Cirque. Incluye la placa de desarrollo Alps Alpine Valley, un sensor magnético, un sensor de fuerza, un sensor capacitivo de Cirque y accesorios.",
    "A bundled evaluation package for prototyping physical controls, position-sensing interfaces, and haptic feedback with Alps Alpine Sensor/HMI Boards. Includes the Alps Alpine Valley Development Board, 2 variants of Resistive Position Sensors, ThumbPointer™, Haptic Reactor, & accessories.": "Un paquete de evaluación para crear prototipos de controles físicos, interfaces de detección de posición y respuesta háptica con placas de sensores/HMI de Alps Alpine. Incluye la placa de desarrollo Alps Alpine Valley, dos variantes de sensores de posición resistivos, ThumbPointer™, un reactor háptico y accesorios.",
    "The Alps Alpine Valley Development Kit is included in both bundle options, giving you a common platform for connecting, evaluating, and expanding your sensor or HMI prototype.": "El kit de desarrollo Alps Alpine Valley está incluido en ambas opciones de paquete y proporciona una plataforma común para conectar, evaluar y ampliar su prototipo de sensor o HMI.",
    "Includes magnetic and force sensor boards, Cirque Yeti 2, accessories, and the Alps Alpine Valley Development Kit.": "Incluye placas de sensores magnéticos y de fuerza, Cirque Yeti 2, accesorios y el kit de desarrollo Alps Alpine Valley.",
    "Includes two resistive position variants, ThumbPointer, Haptic Reactor, accessories, and the Alps Alpine Valley Development Kit.": "Incluye dos variantes de posición resistiva, ThumbPointer, Haptic Reactor, accesorios y el kit de desarrollo Alps Alpine Valley.",
    "Provide customers with a clearer path to the tools, examples, and guidance they need to begin development faster. This space highlights resources that reduce setup friction, simplify proof-of-concept work, and support more confident experimentation with Alps Alpine connected product solutions.": "Ofrecemos a los clientes un camino más claro hacia las herramientas, ejemplos y orientación que necesitan para comenzar el desarrollo con mayor rapidez. Este espacio reúne recursos que reducen la complejidad de la configuración, simplifican las pruebas de concepto y permiten experimentar con mayor confianza con las soluciones de productos conectados de Alps Alpine.",
    "Through development kits and a growing series of available component boards, it is now quicker and easier than ever to evaluate Alps Alpine components. These solutions are designed to be user-friendly, require minimal technical setup, and are supported by open-source resources to help make evaluation and integration faster, smoother, and more accessible.": "Con los kits de desarrollo y una creciente serie de placas de componentes disponibles, ahora es más rápido y sencillo que nunca evaluar los componentes de Alps Alpine. Estas soluciones están diseñadas para ser fáciles de usar, requieren una configuración técnica mínima y cuentan con recursos de código abierto para que la evaluación y la integración sean más rápidas, fluidas y accesibles.",
    "The Alps Alpine Valley Development Kit provides both hardware and software to help users quickly connect, evaluate, and integrate a variety of Alps Alpine components into their current system or setup. The kit includes interface options that simplify component and device connections, while the graphical user interface allows users to instantly visualize component outputs in a clear and useful way.": "El kit de desarrollo Alps Alpine Valley ofrece hardware y software para ayudar a los usuarios a conectar, evaluar e integrar rápidamente distintos componentes de Alps Alpine en su sistema o configuración actual. Incluye opciones de interfaz que simplifican las conexiones de componentes y dispositivos, mientras que la interfaz gráfica permite visualizar de inmediato las salidas de los componentes de forma clara y útil.",
    "This kit helps users determine whether a particular sensor, or a group of sensors, will meet their application needs while also supporting a smoother path from evaluation to integration.": "Este kit ayuda a determinar si un sensor concreto, o un grupo de sensores, satisface las necesidades de una aplicación y facilita el paso de la evaluación a la integración.",
    "The Alps Alpine sensor & HMI boards, with Qwiic Connectors, provide a streamlined path to evaluation through standardized I²C connections, open-source libraries (coming soon), and supporting documentation to help make integration faster and smoother. We are continuing to develop additional sensor & HMI boards featuring Alps Alpine components to support easier integration and faster evaluation of our components and devices.": "Las placas de sensores y HMI de Alps Alpine con conectores Qwiic proporcionan un camino ágil hacia la evaluación mediante conexiones I²C estandarizadas, bibliotecas de código abierto (próximamente) y documentación de apoyo para hacer la integración más rápida y fluida. Seguimos desarrollando placas adicionales de sensores y HMI con componentes Alps Alpine para facilitar la integración y acelerar la evaluación de nuestros componentes y dispositivos.",
    "Cirque Corporation": "Corporación Cirque",
    "Cirque Corporation is part of the Alps Alpine Group and is known for capacitive touch technologies that support modern human-machine interface development. Through collaboration across the group, we are working to support Cirque capacitive touch modules within Alps Alpine Valley development platforms so customers can evaluate more interface options within a consistent development workflow.": "Cirque Corporation forma parte del Grupo Alps Alpine y es conocida por sus tecnologías de tacto capacitivo que respaldan el desarrollo moderno de interfaces hombre-máquina. Mediante la colaboración dentro del grupo, trabajamos para que los módulos de tacto capacitivo de Cirque sean compatibles con las plataformas de desarrollo Alps Alpine Valley, de modo que los clientes puedan evaluar más opciones de interfaz con un flujo de trabajo coherente.",
    "Access Cirque developer resources for documentation, tooling, and supporting information related to their touch modules and platform enablement.": "Acceda a los recursos para desarrolladores de Cirque para consultar documentación, herramientas e información de apoyo sobre sus módulos táctiles y la habilitación de plataformas.",
    "Abstract company-themed artwork for the About Us page": "Ilustración abstracta con temática corporativa para la página Acerca de nosotros",
    "Contact support illustration with communication and helpdesk elements": "Ilustración de asistencia de contacto con elementos de comunicación y mesa de ayuda",
    "Engineering components, sensing, connectivity, and mobility solutions for North America.": "Soluciones de componentes, detección, conectividad y movilidad para Norteamérica.",
    "Alps Alpine North America is part of the global Alps Alpine Group and supports a broad set of markets including automotive, consumer appliances, mobile devices, and industrial equipment.": "Alps Alpine North America forma parte del Grupo Alps Alpine global y presta apoyo a una amplia variedad de mercados, incluidos automoción, electrodomésticos, dispositivos móviles y equipos industriales.",
    "Alps Alpine presents its broader company mission around creating value for people and society on a brighter planet, with a vision centered on shaping a future where technology extends your senses.": "Alps Alpine presenta una misión empresarial centrada en crear valor para las personas y la sociedad en un planeta más brillante, con la visión de forjar un futuro en el que la tecnología amplía los sentidos.",
    "Emerging IoT and data-driven solutions": "Soluciones emergentes de IoT basadas en datos",
    "The North America information page lists offices and facilities including Santa Clara, Auburn Hills, McAllen, Dublin, Redmond, and Torrance, giving the organization a broad engineering and customer-support footprint.": "La página de información de Norteamérica enumera oficinas e instalaciones en Santa Clara, Auburn Hills, McAllen, Dublín, Redmond y Torrance, lo que proporciona a la organización una amplia presencia de ingeniería y atención al cliente.",
    "Technology development backed by a larger product and systems organization.": "Desarrollo tecnológico respaldado por una organización más amplia de productos y sistemas.",
    "Across the Alps Alpine business, the public company overview emphasizes products and services spanning touch and operation, sensing and communications, and mobility-focused systems. That larger company context is what this site is meant to support: giving customers and developers a clearer path into the tools, kits, modules, and software resources connected to those technologies.": "En el negocio de Alps Alpine, la presentación pública de la empresa destaca productos y servicios de tacto y operación, detección y comunicaciones, y sistemas orientados a la movilidad. Este sitio respalda ese contexto empresarial más amplio al ofrecer a clientes y desarrolladores un camino más claro hacia las herramientas, kits, módulos y recursos de software relacionados con esas tecnologías.",
    "Rather than acting only as a repository landing page, this website is intended to be a development-facing front door for evaluating products, exploring technical examples, and finding the right starting points for integration work.": "En lugar de funcionar solo como una página de destino de repositorios, este sitio web está pensado como una puerta de entrada para el desarrollo: evaluar productos, explorar ejemplos técnicos y encontrar el punto de partida adecuado para el trabajo de integración.",
    "HMI": "HMI",
    "Public development materials can include firmware and SDKs for embedded platforms, integration examples for components and evaluation kits, Swift-based and cross-platform UI tools, and protocol or communication libraries.": "Los materiales de desarrollo públicos pueden incluir firmware y SDK para plataformas integradas, ejemplos de integración para componentes y kits de evaluación, herramientas de interfaz de usuario basadas en Swift y multiplataforma, y bibliotecas de protocolos o comunicaciones.",
    "GitHub logo": "Logotipo de GitHub",
    "Public AANA GitHub": "GitHub público de AANA",
    "Check out the public Alps Alpine North America GitHub organization for examples, development resources, and supporting materials that help customers explore available tools, modules, and software more effectively.": "Consulte la organización pública de GitHub de Alps Alpine North America para ver ejemplos, recursos de desarrollo y materiales de apoyo que ayudan a los clientes a explorar las herramientas, módulos y software disponibles de manera más eficaz.",
    "This site gives customers and developers a central place to explore Alps Alpine development products, review supporting technical resources, and find practical starting points for evaluation, prototyping, and integration work.": "Este sitio ofrece a clientes y desarrolladores un lugar central para explorar productos de desarrollo de Alps Alpine, revisar recursos técnicos de apoyo y encontrar puntos de partida prácticos para evaluación, creación de prototipos e integración.",
    "The Alps Alpine Sensor/HMI Board suite enables fast, flexible prototyping with the Alps Alpine Valley Development Board. For custom applications, the boards can also be easily integrated with a wide range of existing microcontrollers over I²C, with an easy-to-use open-source Arduino library available to simplify development.": "La suite de placas de sensores y HMI de Alps Alpine permite crear prototipos rápidos y flexibles con la placa de desarrollo Alps Alpine Valley. Para aplicaciones personalizadas, las placas también pueden integrarse fácilmente con una amplia gama de microcontroladores existentes mediante I²C, con una biblioteca Arduino de código abierto fácil de usar que simplifica el desarrollo.",
    "Since the Sensor/HMI Board only requires I²C communication, it can be integrated with a wide range of development platforms. The Arduino UNO R4 WiFi is one option for building a custom solution with the Alps Alpine Arduino library, but other Arduino-compatible boards can also be used with a built-in Qwiic connector or by breaking out the Qwiic connection to standard I²C pins.": "Como la placa de sensor/HMI solo requiere comunicación I²C, puede integrarse con una amplia gama de plataformas de desarrollo. Arduino UNO R4 WiFi es una opción para crear una solución personalizada con la biblioteca Arduino de Alps Alpine, pero también pueden utilizarse otras placas compatibles con Arduino, con un conector Qwiic integrado o conectando Qwiic a pines I²C estándar.",
    "The 3V3 pin is not regulated. Use only a 3.3 V supply; applying a different voltage may damage onboard components. Reflashing or modifying the preinstalled firmware is an advanced operation performed at your own risk and may prevent the board from working with prebuilt tools or demo applications until compatible firmware is restored.": "El pin 3V3 no está regulado. Utilice únicamente una fuente de 3,3 V; aplicar otro voltaje puede dañar los componentes integrados. Volver a programar o modificar el firmware preinstalado es una operación avanzada que se realiza bajo su propio riesgo y puede impedir que la placa funcione con herramientas prediseñadas o aplicaciones de demostración hasta que se restaure un firmware compatible.",
    "The two cuttable traces control the board's internal I2C pull-up resistors. By default, each outer pad is bridged to its center pad, enabling pull-ups on the SDA and SCL lines. Cutting the copper trace between an outer pad and its center pad removes the pull-up for that respective I2C line.": "Las dos pistas cortables controlan las resistencias pull-up I²C internas de la placa. De forma predeterminada, cada pad exterior está unido a su pad central, lo que habilita los pull-up en las líneas SDA y SCL. Cortar la pista de cobre entre un pad exterior y su pad central elimina el pull-up de esa línea I²C.",
    "Each board supports four assigned I2C addresses, selected with the two solder-jumper pads labeled ADDR1 and ADDR0. The default address is selected out of the box with both pads open. Soldering a pad sets its corresponding binary value to 1, allowing multiple identical boards to share one bus when each uses a different address selection.": "Cada placa admite cuatro direcciones I²C asignadas, seleccionadas mediante los dos pads de puente de soldadura etiquetados ADDR1 y ADDR0. La dirección predeterminada viene seleccionada de fábrica con ambos pads abiertos. Soldar un pad establece su valor binario correspondiente en 1, lo que permite que varias placas idénticas compartan un mismo bus cuando cada una utiliza una selección de dirección distinta.",
    "Each board includes a red power-indicator LED that illuminates when the 3.3 V rail is powered. Use it as a quick confirmation that the board is receiving power before continuing with I2C communication or software setup.": "Cada placa incluye un LED rojo indicador de alimentación que se ilumina cuando el riel de 3,3 V está alimentado. Úselo como confirmación rápida de que la placa recibe alimentación antes de continuar con la comunicación I²C o la configuración del software.",
    "Choose the hookup path that best fits your development workflow. The Alps Alpine Valley Development Kit provides a streamlined platform for evaluating Sensor/HMI boards, while a custom solution lets you connect the board to your own I2C-capable microcontroller and system architecture.": "Elija el método de conexión que mejor se adapte a su flujo de desarrollo. El kit de desarrollo Alps Alpine Valley proporciona una plataforma optimizada para evaluar placas de sensores/HMI, mientras que una solución personalizada permite conectar la placa a su propio microcontrolador compatible con I²C y a la arquitectura de su sistema.",
    "Use this block to describe the recommended hookup path when pairing the Sensor/HMI board with the Alps Alpine Valley Development Kit. This is a good place for setup notes, connection order, and any validation steps that should happen before moving into software setup.": "Use este bloque para describir el método de conexión recomendado al combinar la placa de sensor/HMI con el kit de desarrollo Alps Alpine Valley. Es un buen lugar para incluir notas de configuración, orden de conexión y pasos de validación antes de continuar con la configuración del software.",
    "Use this block to describe the alternative hookup path for a custom controller or embedded design. This is the right place for notes about external I2C hosts, logic-level compatibility, power-supply expectations, and any differences compared with the Alps Alpine Valley Development Kit flow.": "Use este bloque para describir el método de conexión alternativo para un controlador personalizado o diseño integrado. Es el lugar adecuado para incluir notas sobre hosts I²C externos, compatibilidad de niveles lógicos, requisitos de alimentación y diferencias frente al flujo del kit de desarrollo Alps Alpine Valley.",
    ". If you have not previously installed an Arduino library, please check out our": ". Si no ha instalado previamente una biblioteca de Arduino, consulte nuestra",
    "If you need technical support, additional information, or something is not working as expected, please head to the": "Si necesita asistencia técnica, información adicional o algo no funciona como se esperaba, visite la",
    "and submit a support request.": "y envíe una solicitud de asistencia.",
    "If bugs or issues are found in open-source repository resources, please submit an issue on the corresponding": "Si encuentra errores o problemas en los recursos de repositorios de código abierto, envíe un issue en el",
    ".": ".",
    "Download the STL file for the ThumbPointer™ knob accessory.": "Descargue el archivo STL para el accesorio de perilla ThumbPointer™.",
    "Download the STL file for the resistive position sensor rotary knob accessory.": "Descargue el archivo STL para el accesorio de perilla giratoria del sensor de posición resistivo.",
    "Download the STL file for the 3D-printed board table attachment.": "Descargue el archivo STL para el accesorio de mesa de placa impreso en 3D.",
    "Download the STL file for the 3D-printed table button.": "Descargue el archivo STL para el botón de mesa impreso en 3D.",
    "Download the open-source KiCad PCB design release, including schematic, manufacturing, mechanical, and viewable files.": "Descargue la versión de diseño de PCB KiCad de código abierto, incluidos archivos de esquemático, fabricación, mecánicos y visualizables.",
    "View board specifications, supported component details, and purchasing information.": "Consulte las especificaciones de la placa, los detalles de los componentes compatibles y la información de compra.",
    "View board specifications, component variants, and purchasing information.": "Consulte las especificaciones de la placa, las variantes de componentes y la información de compra.",
    "Sensor board for detecting different magnetic poles by utilizing Alps Alpine's HGDEDM013A component.": "Placa de sensor para detectar distintos polos magnéticos mediante el componente HGDEDM013A de Alps Alpine.",
    "ThumbPointer™ HMI board using the Alps Alpine RKJXV122400R to provide (x,y) pointer coordinates and integrated button press state.": "Placa HMI ThumbPointer™ que utiliza el RKJXV122400R de Alps Alpine para proporcionar coordenadas de puntero (X,Y) y estado de pulsación de botón integrado.",
    "Sensor board using the Alps Alpine HSFPAR304A force sensor to provide load-detection values across a 0 to 13N force range.": "Placa de sensor que utiliza el sensor de fuerza HSFPAR304A de Alps Alpine para proporcionar valores de detección de carga en un intervalo de fuerza de 0 a 13 N.",
    "Sensor board containing either the Alps Alpine RDC9010007 (Variant RDC9) or the Alps Alpine RD6R1A0008 (Variant RD6) resistive position sensor to read out value for determining an angle value.": "Placa de sensor que incorpora el sensor de posición resistivo Alps Alpine RDC9010007 (variante RDC9) o RD6R1A0008 (variante RD6) para leer el valor que permite determinar un ángulo.",
    "Capacitive-touch HMI board with a touch slider, four touch buttons, and a touch trackpad for X/Y position and touch-state data. Includes Qwiic-style and ribbon-cable connectors with I2C communication.": "Placa HMI de tacto capacitivo con un deslizador táctil, cuatro botones táctiles y un panel táctil para datos de posición X/Y y estado táctil. Incluye conectores de estilo Qwiic y de cable plano con comunicación I²C.",
    "Square capacitive touchpad module that reports X/Y position data over I2C. A ribbon-cable connector supports integration into custom development platforms.": "Módulo de panel táctil capacitivo cuadrado que informa datos de posición X/Y mediante I²C. Un conector de cable plano permite la integración en plataformas de desarrollo personalizadas.",
    "Circular capacitive touchpad module that reports X/Y position data over I2C. Its ribbon-cable connector supports compact touch-interface integration.": "Módulo de panel táctil capacitivo circular que informa datos de posición X/Y mediante I²C. Su conector de cable plano permite una integración compacta de interfaz táctil.",
    "The Alps Alpine Valley Development Kit is a modular evaluation/development platform for quickly connecting, configuring, and testing Alps Alpine sensor and HMI technologies. Paired with provided tools and resources, it enables real-time data visualization and faster prototyping.": "El kit de desarrollo Alps Alpine Valley es una plataforma modular de evaluación y desarrollo para conectar, configurar y probar rápidamente tecnologías de sensores y HMI de Alps Alpine. Junto con las herramientas y los recursos proporcionados, permite visualizar datos en tiempo real y crear prototipos con mayor rapidez.",
    "Sensor development board, featuring Qwiic-style interface, built around the Alps Alpine HGDEDM013A dual switching magnetic sensor for compact magnetic state and pole-detection applications.": "Placa de desarrollo de sensores con interfaz de estilo Qwiic, basada en el sensor magnético de doble conmutación HGDEDM013A de Alps Alpine para aplicaciones compactas de detección de estado magnético y polos.",
    "Force-sensing development board, featuring Qwiic-style interface, built around Alps Alpine's HSFPAR304A for analog load detection (provided over I²C interface) across a wider 0 to 13N force range.": "Placa de desarrollo de detección de fuerza con interfaz de estilo Qwiic, basada en el HSFPAR304A de Alps Alpine para detección analógica de carga, proporcionada mediante I²C, en un intervalo amplio de 0 a 13 N.",
    "Rotary position-sensing development board, featuring Qwiic-style interface, built around using either the Alps Alpine RDC9010007 (Variant RDC9) or the Alps Alpine RD6R1A0008 (Variant RD6) for angular sensing and position feedback.": "Placa de desarrollo de detección de posición rotativa con interfaz de estilo Qwiic, basada en Alps Alpine RDC9010007 (variante RDC9) o RD6R1A0008 (variante RD6) para detección angular y realimentación de posición.",
    "HMI development board, featuring Qwiic-style interface, built using the Alps Alpine RKJXV122400R ThumbPointer™ to deliver X/Y directional input and center-push button interaction.": "Placa de desarrollo HMI con interfaz de estilo Qwiic, construida con Alps Alpine RKJXV122400R ThumbPointer™ para proporcionar entrada direccional X/Y e interacción mediante botón central.",
    "This guide walks through connecting the Dual Switching Magnetic Sensor Board, confirming I2C communication, and running a first pole-detection example. Use it as a starting point for evaluating the board and integrating it into a Qwiic-based prototype.": "Esta guía explica cómo conectar la placa de sensor magnético de doble conmutación, confirmar la comunicación I²C y ejecutar un primer ejemplo de detección de polos. Úsela como punto de partida para evaluar la placa e integrarla en un prototipo basado en Qwiic.",
    "This guide walks through connecting the Force Sensor Board, confirming I2C communication, and running a first measurement example. Use it as a starting point for evaluating force input and integrating the board into a Qwiic-based prototype.": "Esta guía explica cómo conectar la placa de sensor de fuerza, confirmar la comunicación I²C y ejecutar un primer ejemplo de medición. Úsela como punto de partida para evaluar la entrada de fuerza e integrar la placa en un prototipo basado en Qwiic.",
    "This guide walks through connecting the Resistive Position Sensor Board, confirming I2C communication, and running a first position-readout example. Use it as a starting point for evaluating position sensing in a Qwiic-based prototype.": "Esta guía explica cómo conectar la placa de sensor de posición resistivo, confirmar la comunicación I²C y ejecutar un primer ejemplo de lectura de posición. Úsela como punto de partida para evaluar la detección de posición en un prototipo basado en Qwiic.",
    "This guide walks through connecting the ThumbPointer HMI Board, confirming I2C communication, and running a first input example. Use it as a starting point for evaluating directional and button input in a Qwiic-based prototype.": "Esta guía explica cómo conectar la placa HMI ThumbPointer, confirmar la comunicación I²C y ejecutar un primer ejemplo de entrada. Úsela como punto de partida para evaluar la entrada direccional y de botón en un prototipo basado en Qwiic.",
    "This guide walks through preparing the Alps Alpine Valley Development Kit for development, including hardware connection, software setup, and first-use validation. Use it as the foundation for evaluating and integrating supported Alps Alpine development products.": "Esta guía explica cómo preparar el kit de desarrollo Alps Alpine Valley para el desarrollo, incluida la conexión de hardware, la configuración de software y la validación inicial. Úsela como base para evaluar e integrar productos de desarrollo Alps Alpine compatibles."
  });

  Object.assign(spanish, {
    "Back to Products": "Volver a productos",
    "Back to Getting Started": "Volver a Primeros pasos",
    "Back to Alps Alpine Valley Development Kit": "Volver al kit de desarrollo Alps Alpine Valley",
    "Key Features": "Características principales",
    "Specifications": "Especificaciones",
    "Features & Specifications": "Características y especificaciones",
    "Example Code & Libraries": "Código de ejemplo y bibliotecas",
    "Hookup & Setup Guide": "Guía de conexión y configuración",
    "Setup Page": "Página de configuración",
    "Product Document": "Documento del producto",
    "3D Model": "Modelo 3D",
    "Loading interactive 3D model…": "Cargando modelo 3D interactivo…",
    "Part Number: XY00053A01": "Número de pieza: XY00053A01",
    "Part Number: XY00055A01 (RKJXV122400R)": "Número de pieza: XY00055A01 (RKJXV122400R)",
    "Part Number: XY00056A01 (Variant RD6)": "Número de pieza: XY00056A01 (variante RD6)",
    "Part Number: XY00057A01 (Variant RDC9)": "Número de pieza: XY00057A01 (variante RDC9)",
    "Part Number: XY00059A01 (HSFPAR304A)": "Número de pieza: XY00059A01 (HSFPAR304A)",
    "Part Number: XY00060A01 (HGDEDM013A)": "Número de pieza: XY00060A01 (HGDEDM013A)",
    "Part Number: Coming Soon": "Número de pieza: Próximamente",
    "Purchase XY00056A01 (RD6) Variant (Available Soon)": "Comprar variante XY00056A01 (RD6) (próximamente disponible)",
    "Purchase XY00057A01 (RDC9) Variant (Available Soon)": "Comprar variante XY00057A01 (RDC9) (próximamente disponible)",
    "This module is intended to fit into a Qwiic-style development flow with simplified wiring and fast prototyping around the module electronics.": "Este módulo está pensado para integrarse en un flujo de desarrollo de estilo Qwiic, con cableado simplificado y creación rápida de prototipos en torno a la electrónica del módulo.",
    "Repository with example code & libraries to aid in quick development with the Alps Alpine Sensor/HMI board series.": "Repositorio con código de ejemplo y bibliotecas para facilitar el desarrollo rápido con la serie de placas de sensores/HMI de Alps Alpine.",
    "Hookup and Setup Guide page intended to provide product-specific getting-started instructions, connection details, example workflows, and links to supporting resources.": "Página de guía de conexión y configuración con instrucciones iniciales específicas del producto, detalles de conexión, flujos de trabajo de ejemplo y enlaces a recursos de apoyo.",
    "Schematic documentation of for the Alps Alpine Dual Switching Magnetic Sensor Board (Qwiic).": "Documentación esquemática de la placa de sensor magnético de doble conmutación Alps Alpine (Qwiic).",
    "Schematic documentation of for the Alps Alpine Force Sensor Board (Qwiic).": "Documentación esquemática de la placa de sensor de fuerza Alps Alpine (Qwiic).",
    "Schematic documentation of for the Alps Alpine Resistive Position Sensor Board (Qwiic).": "Documentación esquemática de la placa de sensor de posición resistivo Alps Alpine (Qwiic).",
    "Schematic documentation of for the Alps Alpine ThumbPointer™ HMI Board (Qwiic).": "Documentación esquemática de la placa HMI ThumbPointer™ Alps Alpine (Qwiic).",
    "Download the Dual Switching Magnetic Sensor Board schematic.": "Descargue el esquemático de la placa de sensor magnético de doble conmutación.",
    "Download the Force Sensor Board schematic.": "Descargue el esquemático de la placa de sensor de fuerza.",
    "Download the Resistive Position Sensor Board schematic.": "Descargue el esquemático de la placa de sensor de posición resistivo.",
    "Download the ThumbPointer HMI Board schematic.": "Descargue el esquemático de la placa HMI ThumbPointer.",
    "Official overview and outline specifications for the HGDEDM013A magnetic sensor.": "Descripción general y especificaciones resumidas oficiales del sensor magnético HGDEDM013A.",
    "Official overview and outline specifications for the HSFPAR304A force sensor.": "Descripción general y especificaciones resumidas oficiales del sensor de fuerza HSFPAR304A.",
    "Official overview and outline specifications for the RDC9010007 resistive position sensor.": "Descripción general y especificaciones resumidas oficiales del sensor de posición resistivo RDC9010007.",
    "Official overview and outline specifications for the RD6R1A0008 resistive position sensor.": "Descripción general y especificaciones resumidas oficiales del sensor de posición resistivo RD6R1A0008.",
    "Official overview and outline specifications for the RKJXV122400R ThumbPointer™ HMI component.": "Descripción general y especificaciones resumidas oficiales del componente HMI ThumbPointer™ RKJXV122400R.",
    "The Alps Alpine Valley Development Kit is a modular evaluation and prototyping platform designed to simplify the testing of Alps Alpine sensor and human-machine interface technologies. By combining a flexible I/O development board with public tools and open-source resources, Valley enables engineers to quickly connect compatible devices, configure operating parameters, and visualize live sensor data through an intuitive graphical interface.": "El kit de desarrollo Alps Alpine Valley es una plataforma modular de evaluación y creación de prototipos diseñada para simplificar las pruebas de tecnologías de sensores e interfaz hombre-máquina de Alps Alpine. Al combinar una placa de desarrollo de E/S flexible con herramientas públicas y recursos de código abierto, Valley permite a los ingenieros conectar dispositivos compatibles, configurar parámetros de funcionamiento y visualizar datos de sensores en tiempo real mediante una interfaz gráfica intuitiva.",
    "Valley supports a wide range of technologies, including position, magnetic, force, joystick, capacitive-touch, proximity, and haptic solutions. Multiple Qwiic I²C connections make it easy to connect and chain compatible sensor boards, while additional I²C and GPIO connections provide flexibility for evaluating different hardware configurations. The board also includes configurable buttons and LEDs, dual haptic drivers, and USB and Wireless Communication (Coming Soon) capabilities.": "Valley admite una amplia gama de tecnologías, incluidas soluciones de posición, magnéticas, de fuerza, joystick, tacto capacitivo, proximidad y hápticas. Varias conexiones Qwiic I²C facilitan conectar y encadenar placas de sensores compatibles, mientras que las conexiones I²C y GPIO adicionales ofrecen flexibilidad para evaluar distintas configuraciones de hardware. La placa también incluye botones y LED configurables, controladores hápticos dobles y funciones de comunicación USB e inalámbrica (próximamente).",
    "Modular evaluation platform for Alps Alpine sensor and HMI technologies": "Plataforma modular de evaluación para tecnologías de sensores y HMI de Alps Alpine",
    "Live data visualization and device configuration using the PEAK PC application": "Visualización de datos en tiempo real y configuración de dispositivos con la aplicación para PC PEAK",
    "Two chainable Qwiic I²C host connections": "Dos conexiones host Qwiic I²C encadenables",
    "I²C and GPIO connectivity": "Conectividad I²C y GPIO",
    "Two configurable buttons and two configurable LEDs": "Dos botones configurables y dos LED configurables",
    "Dual haptic drivers for tactile-feedback development": "Controladores hápticos dobles para desarrollo de respuesta táctil",
    "USB and Wireless Communication (Coming Soon) host communication": "Comunicación host USB e inalámbrica (próximamente)",
    "Support for evaluating multiple sensors within a single system": "Compatibilidad para evaluar varios sensores en un mismo sistema",
    "Product Type": "Tipo de producto",
    "Modular sensor and HMI evaluation platform": "Plataforma modular de evaluación de sensores y HMI",
    "Sensor Connectivity": "Conectividad de sensores",
    "2 Qwiic I2C ports, 1 Cirque Module port, and 7+ configurable GPIO connections": "2 puertos Qwiic I2C, 1 puerto de módulo Cirque y más de 7 conexiones GPIO configurables",
    "Host Connectivity": "Conectividad host",
    "USB and Wireless Communication (Coming Soon)": "USB y comunicación inalámbrica (próximamente)",
    "Onboard Controls": "Controles integrados",
    "Haptic Support": "Compatibilidad háptica",
    "Dual haptic drivers": "Controladores hápticos dobles",
    "Software Support": "Compatibilidad de software",
    "Companion PC Developer application for Windows": "Aplicación complementaria para desarrolladores de PC en Windows",
    "Peak Development Suite - PC Application": "Suite de desarrollo Peak - Aplicación para PC",
    "The Peak Development Suite - PC Application is the desktop companion for the Alps Alpine Valley - Development Kit. It is intended to simplify development kit setup, device communication, live data visualization, and future configuration workflows through a single PC-based interface.": "La aplicación para PC Peak Development Suite es el complemento de escritorio del kit de desarrollo Alps Alpine Valley. Está diseñada para simplificar la configuración del kit, la comunicación con dispositivos, la visualización de datos en tiempo real y futuros flujos de configuración mediante una única interfaz de PC.",
    "Download PC Application": "Descargar aplicación para PC",
    "Built around the HGDEDM013A switching-output magnetic sensor.": "Basada en el sensor magnético de salida conmutada HGDEDM013A.",
    "Dual polarity / dual output": "Doble polaridad / doble salida",
    "Dual polarity / dual output sensing concept for distinguishing magnetic pole conditions.": "Concepto de detección de doble polaridad y doble salida para distinguir las condiciones de polos magnéticos.",
    "Sensing element": "Elemento sensor",
    "Sensor size": "Tamaño del sensor",
    "Component Supply voltage": "Voltaje de alimentación del componente",
    "Component Supply current": "Corriente de alimentación del componente",
    "Operating magnetic field": "Campo magnético de funcionamiento",
    "Board Supply voltage": "Voltaje de alimentación de la placa",
    "Temperature range": "Rango de temperatura",
    "The Alps Alpine Dual Switching Magnetic Sensor Board (Qwiic) is a packaged board, featuring the Qwiic-style interface, built around the HGDEDM013A component to allow for quick and rapid prototyping.": "La placa de sensor magnético de doble conmutación Alps Alpine (Qwiic) es una placa integrada con interfaz de estilo Qwiic, basada en el componente HGDEDM013A para permitir una creación de prototipos rápida.",
    "The HGDEDM013A as a switching-output magnetic sensor with dual polarity and dual output behavior, which makes it a strong fit for compact pole-detection and magnetic-state sensing designs.": "El HGDEDM013A es un sensor magnético de salida conmutada con comportamiento de doble polaridad y doble salida, lo que lo hace idóneo para diseños compactos de detección de polos y estados magnéticos.",
    "Built around the HSFPAR304A force sensor.": "Basada en el sensor de fuerza HSFPAR304A.",
    "Load detection": "Detección de carga",
    "On-board differential instrumentation amplifier for amplifying the force sensor output.": "Amplificador de instrumentación diferencial integrado para amplificar la salida del sensor de fuerza.",
    "High durability rated for 1,000,000 cycles.": "Alta durabilidad, con clasificación de 1.000.000 de ciclos.",
    "Force range": "Rango de fuerza",
    "Max load rating": "Carga máxima nominal",
    "Operating life": "Vida útil",
    "Operating temperature range": "Rango de temperatura de funcionamiento",
    "Component Force range": "Rango de fuerza del componente",
    "Component Supply voltage": "Voltaje de alimentación del componente",
    "Sensitivity": "Sensibilidad",
    "Linearity": "Linealidad",
    "Interface": "Interfaz",
    "The Alps Alpine Force Sensor Board (Qwiic) is a packaged board, featuring the Qwiic-style interface, built around the HSFPAR304A component to allow for quick and rapid prototyping.": "La placa de sensor de fuerza Alps Alpine (Qwiic) es una placa integrada con interfaz de estilo Qwiic, basada en el componente HSFPAR304A para permitir una creación de prototipos rápida.",
    "The HSFPAR304A is a SMD-unit type analog load-detection force sensor with a 0 to 20 N force range, 1.5 to 6 V supply range, and a 200 N max load rating.": "El HSFPAR304A es un sensor de fuerza analógico de detección de carga tipo SMD con un rango de fuerza de 0 a 20 N, un rango de alimentación de 1,5 a 6 V y una carga máxima nominal de 200 N.",
    "SMD-unit type force sensor with a 4.20 × 3.60 × 2.69 mm package.": "Sensor de fuerza tipo SMD con encapsulado de 4,20 × 3,60 × 2,69 mm.",
    "200 N max load rating for higher overload tolerance.": "Carga máxima nominal de 200 N para una mayor tolerancia a sobrecargas.",
    "Automotive-oriented RDC90 sensor family for positioning applications.": "Familia de sensores RDC90 orientada a aplicaciones de posicionamiento automotriz.",
    "Compact rotary sensor option for long-life angular sensing on the U2 footprint.": "Opción de sensor rotativo compacto para detección angular de larga vida útil en la huella U2.",
    "Connector-type rotary sensor option for the U3 footprint with a wider effective electrical range.": "Opción de sensor rotativo tipo conector para la huella U3 con un rango eléctrico efectivo más amplio.",
    "Long-life design rated for 10,000,000 cycles.": "Diseño de larga duración con clasificación de 10.000.000 de ciclos.",
    "Automotive standard product with 500,000-cycle operating life.": "Producto estándar automotriz con una vida útil de 500.000 ciclos.",
    "Uses the Alps Alpine RDC9010007 compact rotary position sensor.": "Utiliza el sensor de posición rotativo compacto Alps Alpine RDC9010007.",
    "Uses the Alps Alpine RD6R1A0008 Rotary Type RD6R1A Series sensor.": "Utiliza el sensor Alps Alpine RD6R1A0008 de tipo rotativo de la serie RD6R1A.",
    "The Alps Alpine Resistive Position Sensor Board (Qwiic) is a packaged board, featuring the Qwiic-style interface, built around either the RDC9010007 or RD6R1A0008 component to allow for quick and rapid prototyping.": "La placa de sensor de posición resistivo Alps Alpine (Qwiic) es una placa integrada con interfaz de estilo Qwiic, basada en el componente RDC9010007 o RD6R1A0008 para permitir una creación de prototipos rápida.",
    "The RDC9010007 (populated on Variant RDC9) supports compact long-life rotary sensing, while the RD6R1A0008 (populated on Variant RD6) supports a connector-type rotary sensor option with a wider effective electrical range.": "El RDC9010007, instalado en la variante RDC9, admite detección rotativa compacta de larga vida útil, mientras que el RD6R1A0008, instalado en la variante RD6, admite una opción de sensor rotativo tipo conector con un rango eléctrico efectivo más amplio.",
    "Component position": "Posición del componente",
    "Effective electrical range": "Rango eléctrico efectivo",
    "Linearity guarantee range": "Rango de garantía de linealidad",
    "Total resistance": "Resistencia total",
    "Rotational torque": "Par de rotación",
    "Rated voltage": "Voltaje nominal",
    "Mounting method": "Método de montaje",
    "Connector type": "Tipo de conector",
    "Hollow shaft variation": "Variante de eje hueco",
    "Dimensions": "Dimensiones",
    "Board supply voltage": "Voltaje de alimentación de la placa",
    "Built around the RKJXV122400R ThumbPointer™ stick controller.": "Basada en el controlador tipo palanca ThumbPointer™ RKJXV122400R.",
    "Single-shaft directional input with lever return mechanism.": "Entrada direccional de eje único con mecanismo de retorno por palanca.",
    "Center push": "Pulsación central",
    "Center push switch integrated into the control element.": "Interruptor de pulsación central integrado en el elemento de control.",
    "High durability with 2,000,000 directional cycles and 500,000 center-push cycles.": "Alta durabilidad con 2.000.000 de ciclos direccionales y 500.000 ciclos de pulsación central.",
    "Core component": "Componente principal",
    "Directional operating force": "Fuerza de funcionamiento direccional",
    "Push operating force": "Fuerza de funcionamiento de pulsación",
    "Operating angle": "Ángulo de funcionamiento",
    "Component Maximum operating voltage": "Voltaje máximo de funcionamiento del componente",
    "The Alps Alpine ThumbPointer™ HMI Board (Qwiic) is a packaged board, featuring the Qwiic-style interface, built around the RKJXV122400R component to allow for quick and rapid prototyping.": "La placa HMI ThumbPointer™ Alps Alpine (Qwiic) es una placa integrada con interfaz de estilo Qwiic, basada en el componente RKJXV122400R para permitir una creación de prototipos rápida.",
    "The RKJXV122400R is a single-shaft thumb controller with analog directional response and a center push action, making it well suited for menu control, navigation input, and compact user interfaces.": "El RKJXV122400R es un controlador de pulgar de eje único con respuesta direccional analógica y acción de pulsación central, adecuado para control de menús, entrada de navegación e interfaces de usuario compactas.",
    "Shared development platform for connecting, configuring, and evaluating the included modules.": "Plataforma de desarrollo compartida para conectar, configurar y evaluar los módulos incluidos.",
    "Magnetic pole-detection board built around the HGDEDM013A component.": "Placa de detección de polos magnéticos basada en el componente HGDEDM013A.",
    "Force-sensing board built around the HSFPAR304A component for load-detection evaluation.": "Placa de detección de fuerza basada en el componente HSFPAR304A para evaluar la detección de carga.",
    "Capacitive-touch module with a slider, four buttons, and an X/Y touch trackpad.": "Módulo de tacto capacitivo con un deslizador, cuatro botones y un panel táctil X/Y.",
    "Qwiic cables, power supply, and other accessories needed to connect and evaluate the bundle.": "Cables Qwiic, fuente de alimentación y otros accesorios necesarios para conectar y evaluar el paquete.",
    "Angular position-sensing board populated with the RDC9010007 component.": "Placa de detección de posición angular con el componente RDC9010007 instalado.",
    "Angular position-sensing board populated with the RD6R1A0008 component.": "Placa de detección de posición angular con el componente RD6R1A0008 instalado.",
    "Two-axis ThumbPointer control with integrated push switch and I2C interface.": "Control ThumbPointer de dos ejes con interruptor de pulsación integrado e interfaz I2C.",
    "Heavy type AFR-series haptic reactor for high-force tactile feedback evaluation.": "Reactor háptico de tipo pesado serie AFR para evaluar respuesta táctil de alta fuerza.",
    "Accessories": "Accesorios",
    "Resistive Position Sensor Board (RDC9 Variant)": "Placa de sensor de posición resistivo (variante RDC9)",
    "Resistive Position Sensor Board (RD6 Variant)": "Placa de sensor de posición resistivo (variante RD6)",
    "A magnet with identifiable north and south poles": "Un imán con polos norte y sur identificables",
    "For span calibration: a steady, known calibration mass or force": "Para la calibración de escala: una masa o fuerza de calibración conocida y estable",
    "Example: two-pack educational bar magnets with clearly marked north and south poles. View the Amazon listing.": "Ejemplo: paquete de dos imanes de barra educativos con polos norte y sur claramente marcados. Consulte el anuncio de Amazon.",
    "Example: a 1 kg calibration weight provides approximately 9.81 N, within the recommended 7-10 N span-calibration range. View the Amazon listing.": "Ejemplo: un peso de calibración de 1 kg proporciona aproximadamente 9,81 N, dentro del intervalo recomendado de 7 a 10 N para la calibración de escala. Consulte el anuncio de Amazon.",
    "Interactive 3D model of the Alps Alpine Valley - Development Kit": "Modelo 3D interactivo del kit de desarrollo Alps Alpine Valley",
    "Interactive 3D model of the Dual Switching Magnetic Sensor Board (Qwiic)": "Modelo 3D interactivo de la placa de sensor magnético de doble conmutación (Qwiic)",
    "Interactive 3D model of the Force Sensor Board (Qwiic)": "Modelo 3D interactivo de la placa de sensor de fuerza (Qwiic)",
    "Interactive 3D model of the Resistive Position Sensor Board (Qwiic) - (both variant components populated)": "Modelo 3D interactivo de la placa de sensor de posición resistivo (Qwiic), con ambos componentes de variante instalados",
    "Interactive 3D model of the ThumbPointer HMI Board (Qwiic)": "Modelo 3D interactivo de la placa HMI ThumbPointer (Qwiic)",
    "Home | Alps Alpine Development Hub": "Inicio | Centro de Desarrollo Alps Alpine",
    "Development Products | Alps Alpine Development Hub": "Productos de desarrollo | Centro de Desarrollo Alps Alpine",
    "About Us | Alps Alpine Development Hub": "Acerca de nosotros | Centro de Desarrollo Alps Alpine",
    "Contact Us | Alps Alpine Development Hub": "Contacto | Centro de Desarrollo Alps Alpine",
    "Getting Started | Alps Alpine Development Hub": "Primeros pasos | Centro de Desarrollo Alps Alpine",
    "Page Not Found | Alps Alpine Development Hub": "Página no encontrada | Centro de Desarrollo Alps Alpine",
    "Alps Alpine Valley - Development Kit | Alps Alpine Development Hub": "Kit de desarrollo Alps Alpine Valley | Centro de Desarrollo Alps Alpine",
    "Dual Switching Magnetic Sensor Board (Qwiic) | Alps Alpine Development Hub": "Placa de sensor magnético de doble conmutación (Qwiic) | Centro de Desarrollo Alps Alpine",
    "Force Sensor Board (Qwiic) | Alps Alpine Development Hub": "Placa de sensor de fuerza (Qwiic) | Centro de Desarrollo Alps Alpine",
    "Resistive Position Sensor Board (Qwiic) | Alps Alpine Development Hub": "Placa de sensor de posición resistivo (Qwiic) | Centro de Desarrollo Alps Alpine",
    "ThumbPointer™ HMI Board (Qwiic) | Alps Alpine Development Hub": "Placa HMI ThumbPointer™ (Qwiic) | Centro de Desarrollo Alps Alpine",
    "Sensor Development Kit | Alps Alpine Development Hub": "Kit de desarrollo de sensores | Centro de Desarrollo Alps Alpine",
    "HMI Development Kit | Alps Alpine Development Hub": "Kit de desarrollo HMI | Centro de Desarrollo Alps Alpine",
    "Getting Started - Dual Switching Magnetic Sensor Board (Qwiic) | Alps Alpine Development Hub": "Primeros pasos - Placa de sensor magnético de doble conmutación (Qwiic) | Centro de Desarrollo Alps Alpine",
    "Getting Started - Force Sensor Board (Qwiic) | Alps Alpine Development Hub": "Primeros pasos - Placa de sensor de fuerza (Qwiic) | Centro de Desarrollo Alps Alpine",
    "Getting Started - Resistive Position Sensor Board (Qwiic) | Alps Alpine Development Hub": "Primeros pasos - Placa de sensor de posición resistivo (Qwiic) | Centro de Desarrollo Alps Alpine",
    "Getting Started - ThumbPointer™ HMI Board (Qwiic) | Alps Alpine Development Hub": "Primeros pasos - Placa HMI ThumbPointer™ (Qwiic) | Centro de Desarrollo Alps Alpine"
    ,"← Back to Products": "← Volver a productos"
    ,"← Back to Getting Started": "← Volver a Primeros pasos"
    ,"← Back to Alps Alpine Valley Development Kit": "← Volver al kit de desarrollo Alps Alpine Valley"
    ,"Alps Alpine Component Page": "Página del componente Alps Alpine"
    ,"Alps Alpine RDC9010007 Component Page": "Página del componente Alps Alpine RDC9010007"
    ,"Alps Alpine RD6R1A0008 Component Page": "Página del componente Alps Alpine RD6R1A0008"
    ,"Front face view of the Dual Switching Magnetic Sensor Board (Qwiic)": "Vista frontal de la placa de sensor magnético de doble conmutación (Qwiic)"
    ,"Back face view of the Dual Switching Magnetic Sensor Board (Qwiic)": "Vista posterior de la placa de sensor magnético de doble conmutación (Qwiic)"
    ,"Front face view of the Force Sensor Board (Qwiic)": "Vista frontal de la placa de sensor de fuerza (Qwiic)"
    ,"Back face view of the Force Sensor Board (Qwiic)": "Vista posterior de la placa de sensor de fuerza (Qwiic)"
    ,"Front face view of both Resistive Position Sensor Board (Qwiic) variants (RDC9 & RD6)": "Vista frontal de ambas variantes de la placa de sensor de posición resistivo (Qwiic), RDC9 y RD6"
    ,"Back face view of the Resistive Position Sensor Board (Qwiic) (both variant RDC9 & RD6 components populated)": "Vista posterior de la placa de sensor de posición resistivo (Qwiic) con los componentes de las variantes RDC9 y RD6 instalados"
    ,"Front face view of the Resistive Position Sensor Board (Qwiic) - Variant RDC9": "Vista frontal de la placa de sensor de posición resistivo (Qwiic), variante RDC9"
    ,"Front face view of the Resistive Position Sensor Board (Qwiic) - Variant RD6": "Vista frontal de la placa de sensor de posición resistivo (Qwiic), variante RD6"
    ,"Front face view of the ThumbPointer™ HMI Board (Qwiic)": "Vista frontal de la placa HMI ThumbPointer™ (Qwiic)"
    ,"Back face view of the ThumbPointer™ HMI Board (Qwiic)": "Vista posterior de la placa HMI ThumbPointer™ (Qwiic)"
    ,"Tilted view of the Alps Alpine Valley - Development Kit": "Vista inclinada del kit de desarrollo Alps Alpine Valley"
    ,"Side view of the Alps Alpine Valley Development Kit buttons": "Vista lateral de los botones del kit de desarrollo Alps Alpine Valley"
    ,"Side view of the Alps Alpine Valley Development Kit Qwiic connectors": "Vista lateral de los conectores Qwiic del kit de desarrollo Alps Alpine Valley"
    ,"Alps Alpine Sensor Development Kit overview": "Descripción general del kit de desarrollo de sensores Alps Alpine"
    ,"Alps Alpine HMI Development Kit overview": "Descripción general del kit de desarrollo HMI Alps Alpine"
    ,"Alps Alpine Valley Development Kit included in the Sensor Development Kit": "Kit de desarrollo Alps Alpine Valley incluido en el kit de desarrollo de sensores"
    ,"Alps Alpine Valley Development Kit included in the HMI Development Kit": "Kit de desarrollo Alps Alpine Valley incluido en el kit de desarrollo HMI"
    ,"Dual Switching Magnetic Sensor Board included in the Sensor Development Kit": "Placa de sensor magnético de doble conmutación incluida en el kit de desarrollo de sensores"
    ,"Force Sensor Board included in the Sensor Development Kit": "Placa de sensor de fuerza incluida en el kit de desarrollo de sensores"
    ,"Cirque Yeti 2 module included in the Sensor Development Kit": "Módulo Cirque Yeti 2 incluido en el kit de desarrollo de sensores"
    ,"RDC9 Resistive Position Sensor Board included in the HMI Development Kit": "Placa de sensor de posición resistivo RDC9 incluida en el kit de desarrollo HMI"
    ,"RD6 Resistive Position Sensor Board included in the HMI Development Kit": "Placa de sensor de posición resistivo RD6 incluida en el kit de desarrollo HMI"
    ,"ThumbPointer HMI Board included in the HMI Development Kit": "Placa HMI ThumbPointer incluida en el kit de desarrollo HMI"
    ,"Alps Alpine Heavy type Haptic Reactor included in the HMI Development Kit": "Reactor háptico Alps Alpine de tipo pesado incluido en el kit de desarrollo HMI"
    ,"10kΩ total resistance with a 260° effective electrical range.": "Resistencia total de 10 kΩ con un rango eléctrico efectivo de 260°.",
    "3.8kΩ total resistance with a 320° effective electrical range.": "Resistencia total de 3,8 kΩ con un rango eléctrico efectivo de 320°.",
    "±3% linearity across a 244° linearity guarantee range.": "Linealidad de ±3 % en un rango de garantía de linealidad de 244°.",
    "±2% linearity across a 310° linearity guarantee range.": "Linealidad de ±2 % en un rango de garantía de linealidad de 310°.",
    "Connector-type mounting style with φ3.53 hollow shaft variation.": "Estilo de montaje tipo conector con variante de eje hueco φ3,53.",
    "Component has 10kΩ total resistance with up to 23° operating angle in each direction.": "El componente tiene una resistencia total de 10 kΩ y un ángulo de funcionamiento de hasta 23° en cada dirección.",
    "0 to 13 N force range with 2.3 mV/V/N sensitivity (Component Max Force Range 0-20N).": "Rango de fuerza de 0 a 13 N con sensibilidad de 2,3 mV/V/N (rango de fuerza máximo del componente: 0 a 20 N).",
    "-*Only one resistive position sensor variant is populated on a board at a time.": "-*Solo se instala una variante de sensor de posición resistivo en cada placa a la vez.",
    "2 configurable buttons and 2 configurable LEDs": "2 botones configurables y 2 LED configurables",
    "Available development bundles": "Paquetes de desarrollo disponibles",
    "Product sections": "Secciones del producto",
    "Choose product image": "Elegir imagen del producto",
    "Show previous product image": "Mostrar imagen anterior del producto",
    "Show next product image": "Mostrar imagen siguiente del producto",
    "Peak Development Suite - PC Application icon": "Icono de la aplicación para PC Peak Development Suite",
    "Copy Code": "Copiar código",
    "Copy example code": "Copiar código de ejemplo",
    "- 3.3 V power reference for the programming connection.": "- Referencia de alimentación de 3,3 V para la conexión de programación.",
    "- Common ground reference.": "- Referencia de tierra común.",
    "- Serial Wire Debug clock signal.": "- Señal de reloj Serial Wire Debug.",
    "- Serial Wire Debug data signal.": "- Señal de datos Serial Wire Debug.",
    "- Microcontroller reset signal.": "- Señal de restablecimiento del microcontrolador.",
    "When using the Alps Alpine Valley Development Board, continue to the": "Cuando utilice la placa de desarrollo Alps Alpine Valley, continúe con la",
    "to get more detailed configuration, setup, and usage information. If using a custom solution, you can continue with this page.": "para obtener información más detallada sobre configuración, instalación y uso. Si utiliza una solución personalizada, puede continuar en esta página.",
    "Arduino UNO R4 WiFi development board": "Placa de desarrollo Arduino UNO R4 WiFi",
    "Dual Switching Magnetic Sensor Board (Qwiic) overview image": "Imagen general de la placa de sensor magnético de doble conmutación (Qwiic)",
    "Force Sensor Board (Qwiic) overview image": "Imagen general de la placa de sensor de fuerza (Qwiic)",
    "Resistive Position Sensor Board (Qwiic) overview image": "Imagen general de la placa de sensor de posición resistivo (Qwiic)",
    "ThumbPointer™ HMI Board (Qwiic) overview image": "Imagen general de la placa HMI ThumbPointer™ (Qwiic)",
    "Force Sensor Board SWD programming pins": "Pines de programación SWD de la placa de sensor de fuerza",
    "Force Sensor Board Qwiic connectors": "Conectores Qwiic de la placa de sensor de fuerza",
    "Force Sensor Board I2C jumpers": "Puentes I2C de la placa de sensor de fuerza",
    "Force Sensor Board I2C address pads": "Almohadillas de dirección I2C de la placa de sensor de fuerza",
    "Force Sensor Board power LED": "LED de alimentación de la placa de sensor de fuerza",
    "Force Sensor Board dimensions drawing": "Dibujo de dimensiones de la placa de sensor de fuerza",
    "Force Sensor Board connected to a custom development platform": "Placa de sensor de fuerza conectada a una plataforma de desarrollo personalizada"
    ,"The raw reading can be converted to an approximate angle.": "La lectura sin procesar puede convertirse en un ángulo aproximado."
    ,"Alps Alpine Valley Development Kit": "Kit de desarrollo Alps Alpine Valley"
    ,"HGDEDM013A magnetic sensor": "Sensor magnético HGDEDM013A"
    ,"HSFPAR304A force sensor": "Sensor de fuerza HSFPAR304A"
    ,"Included, 0.4(+0.5, -0.3) mm travel": "Incluido, recorrido de 0,4 (+0,5, -0,3) mm"
    ,"Dual Switching Magnetic Sensor Board SWD programming pins": "Pines de programación SWD de la placa de sensor magnético de doble conmutación"
    ,"Dual Switching Magnetic Sensor Board Qwiic connectors": "Conectores Qwiic de la placa de sensor magnético de doble conmutación"
    ,"Dual Switching Magnetic Sensor Board I2C jumpers": "Puentes I2C de la placa de sensor magnético de doble conmutación"
    ,"Dual Switching Magnetic Sensor Board I2C address pads": "Almohadillas de dirección I2C de la placa de sensor magnético de doble conmutación"
    ,"Dual Switching Magnetic Sensor Board power LED": "LED de alimentación de la placa de sensor magnético de doble conmutación"
    ,"Dual Switching Magnetic Sensor Board dimensions drawing": "Dibujo de dimensiones de la placa de sensor magnético de doble conmutación"
    ,"Dual Switching Magnetic Sensor Board connected to a custom development platform": "Placa de sensor magnético de doble conmutación conectada a una plataforma de desarrollo personalizada"
    ,"Resistive Position Sensor Board SWD programming pins": "Pines de programación SWD de la placa de sensor de posición resistivo"
    ,"Resistive Position Sensor Board Qwiic connectors": "Conectores Qwiic de la placa de sensor de posición resistivo"
    ,"Resistive Position Sensor Board I2C jumpers": "Puentes I2C de la placa de sensor de posición resistivo"
    ,"Resistive Position Sensor Board I2C address pads": "Almohadillas de dirección I2C de la placa de sensor de posición resistivo"
    ,"Resistive Position Sensor Board power LED": "LED de alimentación de la placa de sensor de posición resistivo"
    ,"Resistive Position Sensor Board dimensions drawing": "Dibujo de dimensiones de la placa de sensor de posición resistivo"
    ,"Resistive Position Sensor Board connected to a custom development platform": "Placa de sensor de posición resistivo conectada a una plataforma de desarrollo personalizada"
    ,"ThumbPointer HMI Board SWD programming pins": "Pines de programación SWD de la placa HMI ThumbPointer"
    ,"ThumbPointer HMI Board Qwiic connectors": "Conectores Qwiic de la placa HMI ThumbPointer"
    ,"ThumbPointer HMI Board I2C jumpers": "Puentes I2C de la placa HMI ThumbPointer"
    ,"ThumbPointer HMI Board I2C address pads": "Almohadillas de dirección I2C de la placa HMI ThumbPointer"
    ,"ThumbPointer HMI Board power LED": "LED de alimentación de la placa HMI ThumbPointer"
    ,"ThumbPointer HMI Board dimensions drawing": "Dibujo de dimensiones de la placa HMI ThumbPointer"
    ,"ThumbPointer HMI Board connected to a custom development platform": "Placa HMI ThumbPointer conectada a una plataforma de desarrollo personalizada"
  });

  Object.assign(spanish, {
    "Page": "Página",
    "Guide section navigation": "Navegación por las secciones de la guía",
    "Qwiic cable 300 mm product image": "Imagen del cable Qwiic de 300 mm",
    "Qwiic logo": "Logotipo de Qwiic",
    "Red and blue educational bar magnets with identifiable north and south poles": "Imanes de barra educativos rojos y azules con polos norte y sur identificables",
    "One kilogram calibration weight for Force Sensor span calibration": "Pesa de un kilogramo para la calibración de escala del sensor de fuerza",
    "Force Sensor Board component overview": "Descripción general de los componentes de la placa de sensor de fuerza",
    "ThumbPointer HMI Board (Qwiic) overview image": "Imagen general de la placa HMI ThumbPointer (Qwiic)",
    "Resistive Position Sensor Board RDC9 SWD programming pins": "Pines de programación SWD de la placa de sensor de posición resistivo RDC9",
    "Resistive Position Sensor Board RDC9 Qwiic connectors": "Conectores Qwiic de la placa de sensor de posición resistivo RDC9",
    "Resistive Position Sensor Board RDC9 I2C jumpers": "Puentes I2C de la placa de sensor de posición resistivo RDC9",
    "Resistive Position Sensor Board RDC9 I2C address pads": "Puentes de selección de dirección I2C de la placa de sensor de posición resistivo RDC9",
    "Resistive Position Sensor Board RDC9 power LED": "LED de alimentación de la placa de sensor de posición resistivo RDC9",
    "Resistive Position Sensor Boards connected to a custom development platform": "Placas de sensor de posición resistivo conectadas a una plataforma de desarrollo personalizada"
  });

  Object.assign(spanish, {
    "Available in Sensor Development Kit": "Disponible en el kit de desarrollo de sensores",
    "Available in HMI Development Kit": "Disponible en el kit de desarrollo HMI",
    "RDC9: Available in HMI Development Kit": "RDC9: disponible en el kit de desarrollo HMI",
    "RD6: Available in HMI Development Kit": "RD6: disponible en el kit de desarrollo HMI"
  });

  const protectedTags = new Set(["CODE", "PRE", "SCRIPT", "STYLE", "NOSCRIPT", "SVG"]);

  function normalize(value) {
    return value.replace(/\s+/g, " ").trim();
  }

  function readCookie(name) {
    const prefix = `${name}=`;
    return document.cookie.split(";").map((item) => item.trim()).find((item) => item.startsWith(prefix))?.slice(prefix.length);
  }

  function saveLanguage(language) {
    document.cookie = `${preferenceKey}=${language}; max-age=31536000; path=/; SameSite=Lax`;
    localStorage.setItem(preferenceKey, language);
  }

  function translateNode(node, dictionary) {
    if (protectedTags.has(node.parentElement?.tagName)) return;
    const value = normalize(node.nodeValue);
    const replacement = dictionary[value] || (value.startsWith("Part Number: ")
      ? `${dictionary["Part Number:"] || "Part Number:"} ${value.slice("Part Number: ".length)}`
      : null);
    if (!replacement) return;

    const leading = node.nodeValue.match(/^\s*/)?.[0] ?? "";
    const trailing = node.nodeValue.match(/\s*$/)?.[0] ?? "";
    node.nodeValue = `${leading}${replacement}${trailing}`;
  }

  function translateAttributeValue(value, dictionary) {
    if (dictionary[value]) return dictionary[value];

    const imageMatch = value.match(/^Show image (\d+) of (\d+)$/);
    if (imageMatch) return dictionary === japanese
      ? `画像 ${imageMatch[1]} / ${imageMatch[2]} を表示`
      : `Mostrar imagen ${imageMatch[1]} de ${imageMatch[2]}`;

    const modelMatch = value.match(/^Show 3D model view (\d+) of (\d+)$/);
    if (modelMatch) return dictionary === japanese
      ? `3Dモデル表示 ${modelMatch[1]} / ${modelMatch[2]} を表示`
      : `Mostrar vista de modelo 3D ${modelMatch[1]} de ${modelMatch[2]}`;

    return value;
  }

  function translateAttributes(dictionary) {
    document.querySelectorAll("[placeholder], [aria-label], [alt], [title]").forEach((element) => {
      ["placeholder", "aria-label", "alt", "title"].forEach((attribute) => {
        const value = element.getAttribute(attribute);
        if (value) element.setAttribute(attribute, translateAttributeValue(value, dictionary));
      });
    });
  }

  function applyGuideTranslation(guides) {
    const translations = guides[window.location.pathname];
    if (!translations) return;

    Object.entries(translations).forEach(([key, content]) => {
      document.querySelectorAll(`[data-guide-localized="${key}"]`).forEach((element) => {
        element.innerHTML = content;
      });
    });
  }

  function applyLanguage(language) {
    const translation = language === "ja"
      ? { dictionary: japanese, guides: guideJapanese }
      : { dictionary: spanish, guides: guideSpanish };

    document.documentElement.lang = language;
    document.body.dataset.language = language;
    const titleSuffix = " | Alps Alpine Development Hub";
    if (translation.dictionary[document.title]) {
      document.title = translation.dictionary[document.title];
    } else if (document.title.endsWith(titleSuffix)) {
      const title = document.title.slice(0, -titleSuffix.length);
      document.title = `${translation.dictionary[title] || title} | ${language === "ja" ? "Alps Alpine 開発ハブ" : "Centro de Desarrollo Alps Alpine"}`;
    }
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((node) => translateNode(node, translation.dictionary));
    translateAttributes(translation.dictionary);
    applyGuideTranslation(translation.guides);
  }

  function updateMenu(language) {
    document.querySelectorAll("[data-language-current]").forEach((element) => {
      element.textContent = language === "ja" ? "日本語" : language === "es" ? "Español" : "English";
    });
    document.querySelectorAll("[data-language-option]").forEach((option) => {
      option.setAttribute("aria-current", String(option.dataset.languageOption === language));
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    const savedLanguage = readCookie(preferenceKey) || localStorage.getItem(preferenceKey) || "en";
    const language = ["ja", "es"].includes(savedLanguage) ? savedLanguage : "en";
    if (language !== "en") applyLanguage(language);
    updateMenu(language);

    document.querySelectorAll("[data-language-switcher]").forEach((switcher) => {
      const toggle = switcher.querySelector("[data-language-toggle]");
      const menu = switcher.querySelector("[data-language-menu]");

      toggle.addEventListener("click", () => {
        const expanded = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", String(!expanded));
        menu.hidden = expanded;
      });

      switcher.querySelectorAll("[data-language-option]").forEach((option) => {
        option.addEventListener("click", () => {
          const selectedLanguage = option.dataset.languageOption;
          saveLanguage(selectedLanguage);
          window.location.reload();
        });
      });
    });
  });
})();
