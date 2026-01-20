class DiagramRightClickMenuComponent {
  // --- Elements ---

  get contextMenu() {
    // FIX ME -> use data-cy
    // return cy.getByDataCy('diagram-context-menu');
    return cy.get('.MuiPaper-root.MuiPopover-paper').filter(':visible');
  }

  // Section "Show in"
  get showInSection() {
    return this.contextMenu.contains('Show in').parent();
  }

  getMenuItem(itemName: string) {
    return this.contextMenu.contains(itemName);
  }

  get menuItemSmartExpand() {
    return this.getMenuItem('Smart expand');
  }

  get menuItemPreciseExpand() {
    return this.getMenuItem('Precise expand');
  }

  get menuItemWideExpand() {
    return this.getMenuItem('Wide expand');
  }

  get menuItemExport() {
    return this.getMenuItem('Export');
  }

  get menuItemDelete() {
    return this.getMenuItem('Delete');
  }

  get menuItemDeleteIncoming() {
    return this.getMenuItem('Delete incoming');
  }

  get menuItemDeleteOutgoing() {
    return this.getMenuItem('Delete outgoing');
  }

  get menuItemBringToFront() {
    return this.getMenuItem('Bring to front');
  }

  get menuItemSendToBack() {
    return this.getMenuItem('Send to back');
  }

  get menuItemOpenInNewWindow() {
    return this.getMenuItem('Open in new window');
  }

  // --- Basic Methods ---

  shouldBeVisible() {
    this.contextMenu.should('be.visible');

    return this;
  }

  shouldNotBeVisible() {
    this.contextMenu.should('not.exist');

    return this;
  }

  shouldContainItems(items: string[]) {
    items.forEach((item) => {
      this.contextMenu.should('contain', item);
    });

    return this;
  }

  shouldNotContainItems(items: string[]) {
    items.forEach((item) => {
      this.contextMenu.should('not.contain', item);
    });

    return this;
  }

  clickMenuItem(menuItemName: string) {
    this.getMenuItem(menuItemName).click();

    return this;
  }

  // --- Show In Section Methods ---

  shouldHaveShowInSection() {
    this.showInSection.should('exist');

    return this;
  }

  shouldNotHaveShowInSection() {
    this.contextMenu.should('not.contain', 'Show in');

    return this;
  }

  shouldHaveShowInItems(expectedItems: string[]) {
    this.showInSection.should('exist');

    expectedItems.forEach((item) => {
      this.contextMenu.should('contain', item);
    });

    return this;
  }

  shouldNotHaveShowInItems(unexpectedItems: string[]) {
    unexpectedItems.forEach((item) => {
      this.contextMenu.should('not.contain', item);
    });

    return this;
  }

  clickShowInItem(itemName: string) {
    this.contextMenu.contains(itemName).click();

    return this;
  }

  // --- Utility Methods ---

  //Zavře context menu pomocí ESC

  close() {
    cy.get('body').type('{esc}');

    return this;
  }

  shouldHaveStandardItems() {
    const standardItems = ['Smart expand', 'Precise expand', 'Wide expand', 'Export', 'Delete'];

    return this.shouldContainItems(standardItems);
  }
}

export default DiagramRightClickMenuComponent;
