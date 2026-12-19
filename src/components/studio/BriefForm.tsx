"use client";

import { useRef, useState, type FormEvent } from "react";
import { Magnetic } from "@/components/ui/Magnetic";
import { ArrowUpRight, CheckIcon, CopyIcon } from "@/components/ui/Icons";
import { BRIEF_BUDGETS, BRIEF_MESSAGE_MAX, BRIEF_TASKS } from "@/data/brief";
import { cn } from "@/lib/utils";

const BUDGETS: readonly string[] = BRIEF_BUDGETS;
const TASKS: readonly string[] = BRIEF_TASKS;
const MESSAGE_MAX = BRIEF_MESSAGE_MAX;

type FieldKey = "name" | "contact" | "message" | "tasks";
type FieldErrors = Partial<Record<FieldKey, string>>;
type Status = "idle" | "sending" | "success";

interface Receipt {
  id: string;
  receivedAt: string;
}

function formatReceivedAt(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("ru-RU", {
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function BriefForm() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [budget, setBudget] = useState(BUDGETS[1]);
  const [tasks, setTasks] = useState<string[]>([]);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [receipt, setReceipt] = useState<Receipt | null>(null);
  const [copied, setCopied] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const contactRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const tasksRef = useRef<HTMLFieldSetElement>(null);

  const clearError = (key: FieldKey) => {
    setErrors((prev) => {
      if (!(key in prev)) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const toggleTask = (task: string) => {
    setTasks((prev) => (prev.includes(task) ? prev.filter((item) => item !== task) : [...prev, task]));
    clearError("tasks");
  };

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (name.trim().length < 2) {
      next.name = "Напишите, как к вам обращаться — хотя бы два символа.";
    }
    if (contact.trim().length < 4) {
      next.contact = "Оставьте почту или ник в Telegram, чтобы мы могли ответить.";
    }
    if (message.trim().length < 20) {
      next.message = "Расскажите о задаче чуть подробнее — минимум 20 символов.";
    }
    if (tasks.length === 0) {
      next.tasks = "Выберите хотя бы одну задачу — так мы поймём, с чего начать.";
    }
    return next;
  };

  const focusFirstInvalid = (next: FieldErrors) => {
    const order: FieldKey[] = ["name", "contact", "message", "tasks"];
    const first = order.find((key) => next[key]);
    if (first === "name") nameRef.current?.focus();
    else if (first === "contact") contactRef.current?.focus();
    else if (first === "message") messageRef.current?.focus();
    else if (first === "tasks") tasksRef.current?.focus();
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      focusFirstInvalid(nextErrors);
      return;
    }

    setErrors({});
    setStatus("sending");

    await new Promise((resolve) => window.setTimeout(resolve, 650));
    const bytes = crypto.getRandomValues(new Uint8Array(3));
    const suffix = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0"))
      .join("")
      .toUpperCase();

    setReceipt({
      id: `BL-${new Date().getFullYear()}-${suffix}`,
      receivedAt: new Date().toISOString(),
    });
    setStatus("success");
  };

  const composeBrief = () => {
    const lines = [
      "Бриф для BoxLab",
      "",
      `Имя: ${name.trim()}`,
      `Контакт: ${contact.trim()}`,
      company.trim() ? `Компания: ${company.trim()}` : null,
      `Бюджет: ${budget}`,
      `Задачи: ${tasks.join(", ")}`,
      "",
      "Задача:",
      message.trim(),
      receipt ? `\nНомер брифа: ${receipt.id}` : null,
    ];
    return lines.filter((line) => line !== null).join("\n");
  };

  const copyBrief = async () => {
    const text = composeBrief();
    let done = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        done = true;
      }
    } catch {
      done = false;
    }
    if (!done) {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      try {
        done = document.execCommand("copy");
      } catch {
        done = false;
      }
      document.body.removeChild(area);
    }
    if (done) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const reset = () => {
    setName("");
    setContact("");
    setCompany("");
    setMessage("");
    setBudget(BUDGETS[1]);
    setTasks([]);
    setErrors({});
    setReceipt(null);
    setCopied(false);
    setStatus("idle");
  };

  return (
    <section className="brief" id="brief" aria-labelledby="brief-title">
      <div className="container-x">
        <div className="brief__head">
          <div>
            <p className="kicker">
              <span className="kicker__dot" aria-hidden="true" />
              03 / Бриф
            </p>
            <h2 id="brief-title" className="brief__title font-display">
              Принесите <span className="text-outline">задачу.</span>
            </h2>
          </div>
          <p className="brief__note">
            Бриф можно заполнить за три минуты. Чем точнее вы опишете продукт, сроки и контекст, тем
            полезнее будет первый ответ — даже если это будет честное «вам это не нужно».
          </p>
        </div>

        <div className="brief__grid">
          <aside className="brief__side" aria-label="Контакты студии">
            <p className="brief__lead font-display">
              Не любите формы? Напишите в двух предложениях, что происходит — этого достаточно для
              старта.
            </p>

            <dl className="brief__contacts font-mono">
              <div>
                <dt>Почта</dt>
                <dd>hello@boxlab.studio</dd>
              </div>
              <div>
                <dt>Telegram</dt>
                <dd>@boxlab_studio</dd>
              </div>
              <div>
                <dt>Ответ</dt>
                <dd>В течение двух рабочих дней</dd>
              </div>
              <div>
                <dt>Формат</dt>
                <dd>Удалённо · Минск, GMT+3</dd>
              </div>
            </dl>

            <ul className="brief__steps font-mono">
              <li>
                <span>01</span>
                Вы отправляете бриф и получаете его номер.
              </li>
              <li>
                <span>02</span>
                Мы задаём уточняющие вопросы и присылаем предварительную оценку.
              </li>
              <li>
                <span>03</span>
                Созвон на 30 минут: рамка, сроки, команда и первый этап.
              </li>
            </ul>

            <p className="brief__demo-note font-mono">
              <span aria-hidden="true">✳</span> Это демонстрационная форма концепт-студии BoxLab:
              контакты вымышлены, заявка не уходит в CRM и не сохраняется на сервере. Вы получите номер
              брифа и сможете скопировать его текст.
            </p>
          </aside>

          <div className="brief__panel glass">
            {status === "success" && receipt ? (
              <div className="brief__receipt" role="status" aria-live="polite">
                <div className="brief__receipt-head">
                  <span className="brief__receipt-icon" aria-hidden="true">
                    <CheckIcon width={26} height={26} />
                  </span>
                  <div>
                    <p className="brief__receipt-kicker font-mono">БРИФ ПРИНЯТ / DEMO</p>
                    <h3 className="brief__receipt-title font-display">Спасибо, {name.trim()}!</h3>
                  </div>
                </div>

                <p className="brief__receipt-text">
                  Заявка прошла проверку в демо-режиме и получила номер{" "}
                  <strong className="font-mono">{receipt.id}</strong>. Он ничего не записал в CRM —
                  скопируйте текст брифа и отправьте его удобным способом, когда студия появится на
                  самом деле.
                </p>

                <dl className="brief__receipt-list font-mono">
                  <div>
                    <dt>Номер</dt>
                    <dd>{receipt.id}</dd>
                  </div>
                  <div>
                    <dt>Получен</dt>
                    <dd>{formatReceivedAt(receipt.receivedAt)}</dd>
                  </div>
                  <div>
                    <dt>Контакт</dt>
                    <dd>{contact.trim()}</dd>
                  </div>
                  <div>
                    <dt>Бюджет</dt>
                    <dd>{budget}</dd>
                  </div>
                  <div>
                    <dt>Задачи</dt>
                    <dd>{tasks.join(", ")}</dd>
                  </div>
                </dl>

                <pre className="brief__receipt-preview">{composeBrief()}</pre>

                <div className="brief__receipt-actions">
                  <button
                    type="button"
                    className="btn btn--primary"
                    onClick={copyBrief}
                    data-cursor-label={copied ? "ГОТОВО" : "КОПИЯ"}
                  >
                    {copied ? <CheckIcon width={16} height={16} /> : <CopyIcon width={16} height={16} />}
                    {copied ? "Скопировано" : "Скопировать бриф"}
                  </button>
                  <button type="button" className="btn btn--ghost" onClick={reset}>
                    Составить новый
                  </button>
                </div>

                <p className="brief__receipt-note font-mono">
                  Демо: данные не отправлены в CRM и не сохранены на сервере.
                </p>
              </div>
            ) : (
              <form className="brief-form" noValidate onSubmit={handleSubmit} aria-describedby="brief-form-note">
                <div className="brief-form__row">
                  <div className={cn("field", errors.name && "has-error")}>
                    <label htmlFor="brief-name" className="field__label font-mono">
                      01 / Имя <span aria-hidden="true">*</span>
                    </label>
                    <input
                      ref={nameRef}
                      id="brief-name"
                      name="name"
                      type="text"
                      className="field__input"
                      placeholder="Как к вам обращаться"
                      value={name}
                      autoComplete="name"
                      required
                      aria-required="true"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "brief-name-error" : undefined}
                      onChange={(event) => {
                        setName(event.target.value);
                        clearError("name");
                      }}
                    />
                    {errors.name && (
                      <p id="brief-name-error" className="field__error font-mono" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className={cn("field", errors.contact && "has-error")}>
                    <label htmlFor="brief-contact" className="field__label font-mono">
                      02 / Контакт <span aria-hidden="true">*</span>
                    </label>
                    <input
                      ref={contactRef}
                      id="brief-contact"
                      name="contact"
                      type="text"
                      className="field__input"
                      placeholder="name@studio.by или @nickname"
                      value={contact}
                      autoComplete="email"
                      required
                      aria-required="true"
                      aria-invalid={Boolean(errors.contact)}
                      aria-describedby={errors.contact ? "brief-contact-error" : undefined}
                      onChange={(event) => {
                        setContact(event.target.value);
                        clearError("contact");
                      }}
                    />
                    {errors.contact && (
                      <p id="brief-contact-error" className="field__error font-mono" role="alert">
                        {errors.contact}
                      </p>
                    )}
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="brief-company" className="field__label font-mono">
                    03 / Компания или проект
                  </label>
                  <input
                    id="brief-company"
                    name="company"
                    type="text"
                    className="field__input"
                    placeholder="Необязательно"
                    value={company}
                    autoComplete="organization"
                    onChange={(event) => setCompany(event.target.value)}
                  />
                </div>

                <fieldset className="field field--budget">
                  <legend className="field__label font-mono">04 / Бюджет</legend>
                  <div className="chips chips--budget">
                    {BUDGETS.map((option) => (
                      <label key={option} className="chip">
                        <input
                          type="radio"
                          name="budget"
                          value={option}
                          checked={budget === option}
                          onChange={() => setBudget(option)}
                        />
                        <span>{option}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <fieldset
                  ref={tasksRef}
                  tabIndex={-1}
                  className={cn("field field--tasks", errors.tasks && "has-error")}
                  aria-describedby={errors.tasks ? "brief-tasks-error" : undefined}
                >
                  <legend className="field__label font-mono">
                    05 / Задачи <span aria-hidden="true">*</span>
                  </legend>
                  <div className="chips">
                    {TASKS.map((task) => (
                      <label key={task} className="chip">
                        <input
                          type="checkbox"
                          name="tags"
                          value={task}
                          checked={tasks.includes(task)}
                          onChange={() => toggleTask(task)}
                        />
                        <span>{task}</span>
                      </label>
                    ))}
                  </div>
                  {errors.tasks && (
                    <p id="brief-tasks-error" className="field__error font-mono" role="alert">
                      {errors.tasks}
                    </p>
                  )}
                </fieldset>

                <div className={cn("field field--message", errors.message && "has-error")}>
                  <div className="field__top">
                    <label htmlFor="brief-message" className="field__label font-mono">
                      06 / Задача <span aria-hidden="true">*</span>
                    </label>
                    <span className="field__count font-mono" aria-hidden="true">
                      {message.length} / {MESSAGE_MAX}
                    </span>
                  </div>
                  <textarea
                    ref={messageRef}
                    id="brief-message"
                    name="message"
                    className="field__input field__textarea"
                    rows={5}
                    maxLength={MESSAGE_MAX}
                    placeholder="Что за продукт, какая цель, сроки, референсы и что уже есть на руках"
                    value={message}
                    required
                    aria-required="true"
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "brief-message-error" : undefined}
                    onChange={(event) => {
                      setMessage(event.target.value);
                      clearError("message");
                    }}
                  />
                  {errors.message && (
                    <p id="brief-message-error" className="field__error font-mono" role="alert">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="brief-form__foot">
                  <p id="brief-form-note" className="brief-form__note font-mono">
                    <span aria-hidden="true">*</span> Обязательные поля. Демо-режим: заявка не уходит в
                    CRM и не хранится.
                  </p>
                  <div className="brief-form__submit-wrap">
                    <Magnetic strength={0.22}>
                      <button
                        type="submit"
                        className="btn btn--primary btn--lg brief-form__submit"
                        disabled={status === "sending"}
                        aria-busy={status === "sending"}
                        data-cursor-label={status === "sending" ? "ОТПРАВКА" : "ОТПРАВИТЬ"}
                      >
                        {status === "sending" ? "Отправляем..." : "Отправить бриф"}
                        <ArrowUpRight width={18} height={18} />
                      </button>
                    </Magnetic>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
