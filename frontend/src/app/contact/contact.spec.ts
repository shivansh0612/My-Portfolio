import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Contact } from './contact';

describe('Contact form', () => {
  let fixture: ComponentFixture<Contact>;
  let http: HttpTestingController;
  let page: HTMLElement;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [Contact],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    fixture = TestBed.createComponent(Contact);
    http = TestBed.inject(HttpTestingController);
    page = fixture.nativeElement;
    await fixture.whenStable();
  });

  afterEach(() => http.verify());

  function fill(id: string, value: string) {
    const input = page.querySelector<HTMLInputElement>('#' + id)!;
    input.value = value;
    input.dispatchEvent(new Event('input'));
  }

  async function submit() {
    page.querySelector('form')!.dispatchEvent(new Event('submit'));
    await fixture.whenStable();
  }

  function fillValid() {
    fill('name', 'Test Person');
    fill('email', 'test@example.com');
    fill('message', 'Hello, this is a test message.');
  }

  it('shows errors and sends nothing when empty', async () => {
    await submit();
    expect(page.textContent).toContain('Enter your name.');
    expect(page.textContent).toContain('Write a message.');
    http.expectNone('/api/contact');
  });

  it('confirms when the API accepts the message', async () => {
    fillValid();
    await submit();
    const call = http.expectOne('/api/contact');
    expect(call.request.body.email).toBe('test@example.com');
    call.flush(null, { status: 202, statusText: 'Accepted' });
    await fixture.whenStable();
    expect(page.textContent).toContain('Message sent');
  });

  it('keeps the text and explains when sending fails', async () => {
    fillValid();
    await submit();
    http.expectOne('/api/contact').flush(null, { status: 500, statusText: 'Error' });
    await fixture.whenStable();
    expect(page.textContent).toContain('Your message was not sent');
    expect(page.querySelector<HTMLInputElement>('#name')!.value).toBe('Test Person');
  });
});
