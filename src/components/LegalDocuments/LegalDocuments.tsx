import Link from 'next/link';
import { withBasePath } from '@/lib/public-path';
import styles from './LegalDocuments.module.css';

const policyPdf = withBasePath('/documents/privacy-policy-balfor.pdf');

export function PrivacyDocumentPage() {
  return (
    <main id="main-content" className={styles.page}>
      <div className={styles.container}>
        <header className={styles.heading}>
          <h1>Политика обработки персональных данных</h1>
          <p>Официальный документ оператора ООО «БАЛФОР»</p>
        </header>

        <div className={styles.documentActions}>
          <a className={styles.actionPrimary} href={policyPdf} download>
            Скачать оригинал PDF
          </a>
          <a className={styles.actionSecondary} href={policyPdf} target="_blank" rel="noreferrer">
            Открыть отдельно
          </a>
        </div>

        <div className={styles.viewer}>
          <iframe
            className={styles.pdfFrame}
            src={`${policyPdf}#view=FitH`}
            title="Официальная политика обработки персональных данных BALFOR, PDF, 16 страниц"
            loading="lazy"
          />
        </div>
        <p className={styles.viewerNote}>
          Если просмотр недоступен в вашем браузере, откройте документ отдельно или скачайте PDF.
        </p>
      </div>
    </main>
  );
}

export function ConsentDocumentPage() {
  return (
    <main id="main-content" className={styles.page}>
      <article className={`${styles.container} ${styles.consentDocument}`}>
        <header className={styles.heading}>
          <h1>Согласие на обработку персональных данных</h1>
          <p>СОГЛАСИЕ</p>
          <p>на обработку персональных данных при отправке формы на сайте BALFOR</p>
          <p>Редакция от 01.12.2026</p>
        </header>

        <div className={styles.legalCopy}>
          <p>
            Я, пользователь сайта https://www.bal-for.ru, действуя свободно, своей волей и в своём
            интересе, даю ООО «БАЛФОР» (ИНН 6439103204, КПП 643901001, адрес: 413841, Саратовская
            область, г. Балаково, ул. Транспортная, д. 10/1; далее — Оператор) согласие на обработку
            персональных данных, которые я предоставляю при отправке формы обратной связи на сайте,
            на следующих условиях.
          </p>

          <section>
            <h2>1. Какие данные обрабатываются</h2>
            <p>Моё имя, номер телефона и выбранный в форме вариант обращения (интересующее направление или тип запроса).</p>
          </section>

          <section>
            <h2>2. Для чего обрабатываются данные</h2>
            <p>
              Для рассмотрения моей заявки, ответа на обращение и связи со мной, в том числе по
              телефону, по вопросам продукции BALFOR и контрактного производства.
            </p>
          </section>

          <section>
            <h2>3. Какие действия допускаются</h2>
            <p>
              Сбор, запись, систематизация, накопление, хранение, уточнение (обновление, изменение),
              извлечение, использование, передача (предоставление, доступ) в объёме, необходимом для
              обработки обращения, блокирование, удаление и уничтожение персональных данных.
              Обработка может осуществляться с использованием средств автоматизации и без них
              (смешанным способом).
            </p>
          </section>

          <section>
            <h2>4. Срок действия и отзыв согласия</h2>
            <p>
              Согласие действует с момента установки отдельной отметки о согласии и отправки формы
              до достижения указанных целей либо до моего отзыва. Отозвать согласие можно, направив
              обращение Оператору по адресу электронной почты{' '}
              <a href="mailto:support@bal-for.ru">support@bal-for.ru</a> или почтовому адресу
              Оператора, указанному выше. После получения отзыва Оператор прекращает обработку в
              случаях и сроки, предусмотренные законодательством Российской Федерации.
            </p>
          </section>

          <section>
            <h2>5. Подтверждение согласия</h2>
            <p>
              Устанавливая отметку (чекбокс) согласия и отправляя форму, я подтверждаю, что
              ознакомлен(а) с настоящим Согласием и предоставляю его добровольно.
            </p>
          </section>
        </div>

        <p className={styles.policyReference}>
          <Link href="/privacy">Политика обработки персональных данных</Link>
        </p>
      </article>
    </main>
  );
}
