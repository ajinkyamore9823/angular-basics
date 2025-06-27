import { CommonModule, NgFor, NgIf } from "@angular/common";
import { Component, Input, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { ConfigDataService } from "../../services/config-data.service";
import { TranslateModule, TranslateService } from "@ngx-translate/core";
import { Subscription } from "rxjs";
import { ModalService } from "../../services/modal.service";
import { ModalComponent } from "../modal/modal.component";
import { HelpInfoComponent } from "../help-info/help-info.component";
import { AboutComponent } from "../about/about.component";
import { TooltipModule } from "../../common/kpit-tooltip/tooltip.module";
import { TooltipPosition } from "../../common/kpit-tooltip/tooltip.enums";
import { AssetUrlPipeStandalone } from "../../Pipe/asset-url.pipe";

@Component({
  selector: "app-breadcrumb-ecu",
  standalone: true,
  imports: [
    NgFor,
    NgIf,
    TranslateModule,
    AssetUrlPipeStandalone,
    ModalComponent,
    CommonModule,
    HelpInfoComponent,
    AboutComponent,
    TooltipModule,
  ],
  templateUrl: "./breadcrumb.component.html",
  styleUrls: ["./breadcrumb.component.scss"],
})
export class BreadcrumbComponent implements OnInit {
  @Input() title: string;
  @Input() breadcrumb: Array<any>;
  TooltipPosition: typeof TooltipPosition = TooltipPosition;

  icon: string;
  helpIcon: any;
  info: string;
  modalTitles: any;
  constructor(
    private router: Router,
    public dataSharingService: ConfigDataService,
    public modalService: ModalService,
    public translationService: TranslateService
  ) {}

  private configDataSubscription: Subscription;
  /**
   *
   * getConfig
   *  */
  getConfig = () => {
    // private configDataSubscription: Subscription;
    this.configDataSubscription =
      this.dataSharingService?.sharedData$?.subscribe((data) => {
        this.icon = data?.["assets_icon"]?.arrow;
        this.helpIcon = data?.["assets_icon"]?.help;
        this.info = data?.["assets_icon"]?.info;
      });
  };
  /**
   *
   * ngOnInit
   *  */
  ngOnInit(): void {
    this.getConfig();
    this.modalTitles = {
      title: "About ECU Config Editor",
    };
  }

  /** method to get router input url*/
  getURL(inputURL: string): void {
    const currentPath = window.location.pathname;
    const basePath = currentPath.split("/").slice(0, 3).join("/");
    const inputBasePath = inputURL.split("/").slice(0, 2).join("/");

    if (basePath !== `/${inputBasePath}`) {
      this.router.navigateByUrl(inputURL);
    }
  }

  getTranslatedTitle(title: string): string {
    if (title.includes("-")) {
      let titles = title.split("-");
      if (titles) {
        const translatedValue = this.translationService.instant(
          titles[0].trim()
        );
        return translatedValue + ` - ${titles[1]}`;
      }
    } else {
      const translatedValue = this.translationService.instant(title);
      return translatedValue;
    }
  }
  /**
   *
   * help
   *  */
  help = () => {
    this.modalService.toggleHelpModal();
  };
  /**
   *
   * about
   *  */
  about = () => {
    this.modalService.toggleHeaderModal();
  };

  onBreadcrumbKeydown(event: KeyboardEvent, url: string): void {
    const links = Array.from(
      document.querySelectorAll(".breadcrumb-list a, .info-help-content img")
    ) as HTMLElement[];
    const currentIndex = links.findIndex((link) => link === event.target);

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      this.getURL(url);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      const nextIndex = (currentIndex + 1) % links.length;
      links[nextIndex]?.focus();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      const prevIndex = (currentIndex - 1 + links.length) % links.length;
      links[prevIndex]?.focus();
    }
  }

  onInfoHelpKeydown(event: KeyboardEvent, type: "about" | "help"): void {
    const links = Array.from(
      document.querySelectorAll(".breadcrumb-list a, .info-help-content img")
    ) as HTMLElement[];
    const currentIndex = links.findIndex((link) => link === event.target);

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (type === "about") {
        this.about();
      } else {
        this.help();
      }
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      const nextIndex = (currentIndex + 1) % links.length;
      links[nextIndex]?.focus();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      const prevIndex = (currentIndex - 1 + links.length) % links.length;
      links[prevIndex]?.focus();
    }
  }

  closeModalHelp = () => this.closeModal("help");
  closeModalAbout = () => this.closeModal("about");

  closeModal = (type: "help" | "about") => {
    switch (type) {
      case "help":
        this.modalService.helpState.next(false);
        break;
      case "about":
        this.modalService.modalHeader.next(false);
        break;
    }
  };
}
