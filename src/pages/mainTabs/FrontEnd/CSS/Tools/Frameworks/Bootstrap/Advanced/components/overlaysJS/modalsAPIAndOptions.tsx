import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ModalsAPIAndOptions = () => {
  const markdownFilePath = 'FrontEnd/CSS/Tools/Frameworks/Bootstrap/Advanced/components/overlaysJS/modalsAPIAndOptions';

  return (
    <>
      <PageLayout>
        <PageTitle title="Modals API & Options" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ModalsAPIAndOptions;
