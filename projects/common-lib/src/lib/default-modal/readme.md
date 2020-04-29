## Custom Ngx-Modal using Service ##
***************************************
## Author: Shobhit Agrawal
***************************************

## Components:
   # default-modal.component.html [Template File]
   # default-modal.component.css [Style File]
   # default-modal.component.ts [Angular Component File]
   # default-modal.service.ts [Angular Service File]
   # default-modal.component.spec.ts [Angular Test File]
   # default-modal.service.spec.ts [Angular Service Test File]

## Requirements:
   # Make sure Bootstrap and Ngx-Bootstrap are installed and working properly in your project.

## Integration and Usage:

   # Add 'CommonLibModule' in 'imports' array of your module file.
     $ import { CommonLibModule } from 'common-lib';
    
   # Import 'DefaultModalService' from 'common-lib' in your Component.ts file
     $ import { DefaultModalService } from 'common-lib';

   # Import 'IConfigParameters' and 'Type' from 'common-lib' in your component.ts file
     $ import { IConfigParameters, Type } from 'common-lib';

   # Make an object of 'DefaultModalService' in your constructor.
     $ Example:

     **** Component.ts ****

        ~ constructor(private modalService: DefaultModalService) {}
        
   # Call 'openModal' function from the 'DefaultModalService' to open the pop-up modal with an object of DataType 'IConfigParameters' as parameter.
     $ Example:

        ~ this.modalService.openModal(configParameters);

## openModal Method:

   $ This is the function in our 'DefaultModalService' which will be reponsible for opening our modal pop-up.
   $ It requires 1 object of DataType 'IConfigParameters' as parameter which we have imported earlier.
   $ 'title', 'content' and 'type' are mandatory keys for our object.

## Configuration Parameter:

    $ It will be an object of datatype 'IConfigParameters' required by openModal() function as it's parameter.
    $ It consist 8 keys 'title', 'content', 'type', 'icon', 'animated, 'backdrop', 'class', 'ignoreBackdropClick'.

  # title : String
    $ Description: It is mandatory key. It accepts string value which will be shown in our modal pop-up as it's title.

  # content : String
    $ Description: It is mandatory key. It accepts string value which will be shown in our modal pop-up as it's body content.

  # type : Type
    $ Description: It is mandatory key. It accepts enum value of 'Type' that we have imported earlier. Values can be either Type.Confirmation or Type.Alert
        Type.Confirmation will be used to show confirmation type of modal pop-up with two buttons as 'Yes' and 'Cancel'.
        Type.Alert will be used to show simple informative type of model pop-up with one button as 'Ok'.

  # icon : String
    $ Description: It can be used for setting an icon in the body content of our pop-up.
                It can take 4 values 'success', 'error', 'warning', 'info'.
                Default Value: Null

  # animated : Boolean
    $ Description: It is used for enabling or disabling the animation of pop-up.
                Set True to Enable and False to Disable the animation.
                Default Value: True

  # backdrop : Boolean
    $ Description: Includes a modal-backdrop element. It is used for enabling or disabling modal-backdrop.
                Set True to Enable and False to Disable the backdrop.
                Default Value: True
     
  # class : String
    $ Description: It is used for setting bootstrap modal classes to our pop-up.
       
        Some classes that might be useful are:

            'modal-lg' : To use large modal box
            'modal-sm' : To use small modal box
            'modal-dialog-centered' : To keep modal box vertically centered
        
        Default Value: Null

  # ignoreBackdropClick : Boolean
    $ Description: It is used for enabling or disabling 'Close modal on click on background'.
                Set True to Disable close popup on background click and False to Enable.
                Default Value: True

  # keyboard : Boolean
    $ Description: Closes the modal when escape key is pressed. It is used to enable or disable esc key interruption for closing pop-up.
                Set True to enable Escape key interruption for closing pop-up and False for disabling it.
                Default Value: True

## buttonPressEvent Method:  

    $ This is the function in our 'DefaultModalService' which returns Promise that can be used to read the events emitted by button click on modal pop-up.

    $ This promise returns one of the 3 strings depends on what button pressed.

   # 'Yes Pressed' :
    $ This string will be returned in case of confirmation type modal, when 'Yes' button is pressed.
   # 'Cancel Pressed' :
    $ This string will be returned in case of confirmation type modal, when 'Cancel' button is pressed.
   # 'Ok Pressed' :
    $ This string will be returned in case of alert type modal, when 'Ok' button is pressed.


# Complete Example :

 ***** Component.ts File ****

    ~ import { DefaultModalService } from 'common-lib'; 
    ~ import { IConfigParameters, Type } from 'common-lib';

    ~ constructor(private modalService: DefaultModalService) {}

    ~ configParameters: IConfigParameters;
    ~ openModal() {
         this.configParameters = {
            title: 'Yayy!!',
            content: 'Welcome to custom modal popup',
            type: Type.Confirmation,
            ignoreBackdropClick: true
         };
         this.modalService.openModal(this.configParameters);
         this.modalService.buttonPressEvent().then(event => {
                this.closeModal(event);
            });
       }

    ~ closeModal(event) {
         if (event === 'Ok Pressed') {
             // Do Something
         } else if (event === 'Yes Pressed') {
             // Do Something
         } else if (event === 'Cancel Pressed') {
             // Do Something
         }
      }
