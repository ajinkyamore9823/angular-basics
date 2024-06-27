/*
    // jscpd:ignore-start
  */
ftp_json = {
    url_str: "/ftp_json/ftp_json.php",
    //main_DIV_JQ:
    //files_DIV_JQ:

    //account_key:
    //dpath_str:
    //displayed_flag:

    //xhrProcess_end_hook:
    //fileClicked_hook: //return true to proceed

    //preset_path_str:
    //preset_file_str:

    //query_obj:

    dir_list_cols_num: 4, //settable

    init: function () {
        fj.main_DIV_JQ = $("DIV#fj_DIV");
        fj.files_DIV_JQ = $("DIV#fj_files_DIV");

        fj.files_DIV_JQ.delegate("P", "click", function () {
            var P_JQ = $(this);
            var
                str = P_JQ.text(),
                class_str = P_JQ.attr("class")
                ;

            if (class_str == "file") {
                if (!fj.fileClicked_hook || fj.fileClicked_hook(P_JQ)) {
                    fj.xhrCall({ command: "download", file: str });
                }

            } else if (class_str == "dir") {
                fj.xhrCall({ command: "dir", folder: str });
            }
        });

        fj.query_obj = fj.queryStrParse();
        pop("server");
        pop("username");
        pop("password");

        function pop(key) {
            if (fj.query_obj[key]) $("INPUT[name=fj_" + key + "_INPUT]").val(fj.query_obj[key]);
        }

        if (fj.query_obj.path) {
            if (fj.query_obj.file) fj.preset_file_str = fj.query_obj.file; //path required for file

            fj.preset_path_str = fj.query_obj.path;
        }

        if (fj.query_obj.server) fj.toggleMain(); //autostart
    },

    queryStrParse: function () {
        var
            obj = {},
            hash,
            hashes = window.location.href.slice(window.location.href.indexOf('?') + 1).split('&')
            ;
        for (var L = hashes.length, i = 0; i < L; i++) {
            hash = hashes[i].split("=");
            obj[hash[0]] = decodeURIComponent(hash[1]);
        }
        return obj;
    },

    waitIndicator: function (flag) {
        fj.wait_flag = flag;
        if (flag) {
            $("IMG#fj_wait_IMG").show();
            fj.main_DIV_JQ.addClass("processing");
        } else {
            $("IMG#fj_wait_IMG").hide();
            fj.main_DIV_JQ.removeClass("processing");
        }
    },

    msg: function (str) {
        alert(str);
    },

    popFpath: function (path_str) {
        $("SPAN#fj_file_path_SPAN").text(path_str || fj.dpath_str); //populate file path span
    },



    toggleMain: function () {
        fj.displayed_flag = !fj.displayed_flag;
        $("BUTTON#fj_main_button").text((fj.displayed_flag ? "Hide" : "Show") + " FTP Panel");
        fj.main_DIV_JQ.slideToggle();
        if (fj.displayed_flag) fj.startPanel();
    },


    startPanel: function () {
        if (!fj.account_key) {
            $("FORM#fj_login_FORM").slideDown(); //show login

            if (fj.query_obj.server && fj.query_obj.username && fj.query_obj.password) {
                fj.xhrCall({
                    command: "login",
                    server: fj.query_obj.server,
                    username: fj.query_obj.username,
                    password: fj.query_obj.password
                });
            } //auto login

        } else if (!fj.dpath_str) {
            fj.xhrCall({
                command: "dir",
                path: fj.preset_path_str //1 time
            });
        }
    },

    xhrCall: function (param_obj) {
        if (fj.wait_flag) return; //call already in progress, abort

        if (!fj.account_key) {
            if (param_obj.command != "login") { //not really needed, shouldnt happen
                cl("no account")
                return;
            }

        } else {
            param_obj.account_key = fj.account_key;
        }

        fj.waitIndicator(true);

        jQuery.ajax({
            url: fj.url_str,
            data: param_obj,
            type: "POST",
            dataType: "json",
            success: function (json) {
                fj.waitIndicator(false);
                if (json && json.command) fj.xhrProcess(json);
            },
            error: function () {
                fj.waitIndicator(false);

                if (fj.xhr_end_hook) fj.xhr_end_hook({ status: "xhr error" });
                else fj.msg("xhr error");
            }
        });
    },

    xhrProcess: function (json) {
        var
            command_str = json.command,
            status_str = json.status
            ;

        if (command_str == "login") {
            if (json.status == "ftp settings set") {
                fj.account_key = json.account_key;
                $("SPAN.fj_server_SPAN").text(json.account_key); //populate server spans
                fj.startPanel();
            }

        } else if (command_str == "logout") {
            if (json.status == "ftp settings forgotten") {
                $("FORM#fj_login_FORM").slideDown(); //show login
                fj.files_DIV_JQ.slideUp(); //hide files
                $("DIV#fj_logout_DIV").slideUp(); //hide logout
                $("DIV#fj_save_DIV").slideUp(); //hide save
                delete fj.dpath_str; //also used as flag
                $("SPAN#fj_dir_path_SPAN").text(""); //clear dir path span
            }

        } else if (command_str == "dir") {
            if (fj.preset_path_str) delete fj.preset_path_str; //use only once

            if (json.status) { //bad directory
                fj.msg(json.status);
                if (fj.preset_file_str) delete fj.preset_file_str;
            }

            if (!json.data) return;

            fj.dpath_str = json.data.path;
            $("SPAN#fj_dir_path_SPAN").text(fj.dpath_str + "/"); //populate dir path span

            var
                list = json.data.directory,
                html_str,

                cols_num = fj.dir_list_cols_num, //or could do dynamic - window-width /min_col_pixels
                size = list.length,
                rows_num,
                ct = 0
                ;

            html_str = '<table><tr valign="top"><td>';

            function add_item(class_str, str) {
                if (ct && ct % rows_num == 0) html_str += "</td><td>";

                html_str += "<p class='" + class_str + "'>" + str + "</p>";
                ct++;
            }

            if (fj.dpath_str != ".") size++; //if not root

            rows_num = Math.ceil(size / cols_num);

            if (fj.dpath_str != ".") add_item("dir", ".."); //if not root

            var L, name_str;
            jQuery.each(list, function (i, str) { //should be sorted alpha already?
                list[i] = str.split(/ +/);
                L = list[i].length;
                if (L == 9) {
                    name_str = list[i][8];
                    if (name_str != "." && name_str != "..") { //linux //i>=2, skip ".", ".."
                        add_item(list[i][0][0] == "d" ? "dir" : "file", name_str);
                        //drwxr-x---  2 chaaad   ... 0 Apr 10 14:08 data
                        //-rwxr-x---  1 chaaad   ... Apr  9 05:27 index.htm
                    }

                } else if (L == 4) { //win
                    add_item(list[i][2] == "<DIR>" ? "dir" : "file", list[i][3]);
                    //12-28-12  07:01AM	   <DIR>OR-311(size)		  database

                } else { //err, print raw to debug
                    add_item("error", str);
                }

            });

            html_str += "</td></tr></table>";

            fj.files_DIV_JQ.html(html_str).slideDown(); //populate, show files

            $("FORM#fj_login_FORM").slideUp(); //hide login
            $("DIV#fj_logout_DIV").slideDown(); //show logout

            if (fj.preset_file_str) { //more auto
                fj.xhrCall({ command: "download", file: fj.preset_file_str });
                delete fj.preset_file_str; //use only once //might as well delete immediately
            }

        } else if (command_str == "download") {
            if (json.data) {
                fj.toggleMain();
                fj.popFpath(json.data.path); //populate file path span
                $("INPUT[name=fj_filename_INPUT]").val(json.data.filename); //populate filename
                //$("DIV#fj_save_DIV").slideDown(); //show save //allow end handler to do

            } else {
                fj.msg(json.status);
            }

        } else if (command_str == "upload") {
            fj.msg(json.status); //only positive status is here, upload has an "Saved OK"

            if (json.data && json.data.filename_flag && json.data.path == fj.dpath_str) { //filename changed and fpath same as dpath
                if (fj.displayed_flag) fj.xhrCall({ command: "dir" }); //reload dir
                else delete fj.dpath_str; //reload dir on next display request
                //if do decide to show filesizes, timestamps in dirlist- always reload dirlist
            }
        }

        if (fj.xhrProcess_end_hook) fj.xhrProcess_end_hook(json);
    }
};
window.fj = ftp_json;
/*
    // jscpd:ignore-end
  */