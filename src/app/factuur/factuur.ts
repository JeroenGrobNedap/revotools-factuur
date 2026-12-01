import { Component } from '@angular/core';

@Component({
  selector: 'app-factuur',
  templateUrl: './factuur.html',
  styleUrl: './factuur.css',
})
export class Factuur {
  protected cols = ['Omschrijving', 'Prijs Excl.', 'BTW perc.', 'Prijs incl.'];
  protected rows: string[][] = [];
  protected prijs: number | string = '';
  protected totaal = 0;
  protected hide = false;
  protected factuurnummer = '';
  protected naam = '';
  protected stad = '';
  protected adres = '';
  protected printClicked = false;
  protected datum: string | null = null;
  protected btwnr = '';
  protected btwToggle = true;
  protected bankToggle = true;

  /** Same as the old number input: a number when it parses, otherwise the raw text. */
  protected setPrijs(value: string): void {
    const n = parseFloat(value);
    this.prijs = isNaN(n) ? value : n;
  }

  protected addRow(prijsInput: HTMLInputElement): void {
    if (!isNaN(this.prijs as number)) {
      this.totaal += parseFloat(String(this.prijs));
      this.rows.push(['Katalysator', '€' + this.prijs, '0%', '€' + this.prijs]);
      this.prijs = '';
      prijsInput.value = '';
    }
  }

  protected hidePrijs(): void {
    this.hide = true;
  }

  protected print(): void {
    this.printClicked = true;
    setTimeout(() => {
      window.print();
    }, 500);
    this.hidePrijs();
  }

  protected setDatum(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.datum = value.split('-').reverse().join('-');
  }

  protected totaalText(): string {
    return '€' + (this.totaal % 1 === 0 ? this.totaal + ',-' : this.totaal);
  }
}
